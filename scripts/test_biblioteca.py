#!/usr/bin/env python3
"""Invariants of the publicly published Montecristo video catalog."""
import hashlib
import json
import re
import unittest
from sync_biblioteca import spanish_episode
from pathlib import Path
from urllib.parse import urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "biblioteca-montecristo" / "catalogo.json"

class BibliotecaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads(CATALOG.read_text(encoding="utf-8"))

    def test_schema(self):
        self.assertEqual(self.data["version"], 2)
        self.assertEqual(self.data["kind"], "idealab-montecristo")
        self.assertRegex(self.data["channelId"], r"^UC[A-Za-z0-9_-]{22}$")
        self.assertGreater(len(self.data["books"]), 0)

    def test_books_and_episodes_are_distinct(self):
        slugs = [b["slug"] for b in self.data["books"]]
        self.assertEqual(len(slugs), len(set(slugs)))
        video_ids = []
        for b in self.data["books"]:
            self.assertTrue(b["title"])
            self.assertIsInstance(b["chapters"], list)
            self.assertGreater(len(b["chapters"]), 0, b["slug"])
            for c in b["chapters"]:
                self.assertTrue(re.fullmatch(r"[A-Za-z0-9_-]{11}", c["id"]))
                self.assertTrue(c["title"])
                self.assertIsInstance(c["description"], str)
                self.assertEqual(c["url"], "https://www.youtube.com/watch?v=" + c["id"])
                video_ids.append(c["id"])
        self.assertEqual(len(video_ids), len(set(video_ids)))

    def test_playlist_urls(self):
        for b in self.data["books"]:
            p = b.get("playlist", "")
            if p:
                split = urlsplit(p)
                self.assertEqual(split.hostname, "www.youtube.com")
                self.assertIn("list", parse_qs(split.query))

    def test_montecristo_spanish_metadata(self):
        monte = next(b for b in self.data["books"] if b["slug"] == "conde-montecristo")
        episodes = {c["id"]: c for c in monte["chapters"]}
        graphics = json.loads((CATALOG.parent / "infografias/index.json").read_text())["books"][monte["slug"]]["chapters"]
        for vid, number, name, day, duration in [
                ("BSoTWtrNVPc", 72, "La señora de Saint-Méran", "2026-10-15", "PT8M14S"),
                ("IvHKCY7hbhU", 73, "La promesa", "2026-12-07", "PT8M16S"),
                ("q3UfI9HIEQo", 74, "La bóveda de la familia Villefort", "2026-12-15", "PT7M9S")]:
            ch = episodes[vid]
            self.assertEqual(ch["title"], f"El conde de Montecristo — Capítulo {number}: {name}")
            self.assertEqual((ch["number"], ch["date"][:10], ch["duration"]), (number, day, duration))
            self.assertTrue(spanish_episode(ch["title"], ch["description"], ch["date"]))
            self.assertEqual(graphics[vid], f"./infografias/conde-montecristo/{vid}.png")
        self.assertFalse(spanish_episode("The Count of Monte Cristo — Chapter 73: The Promise", "English", "2026-12-07"))
        self.assertFalse(spanish_episode(episodes["IvHKCY7hbhU"]["title"], " ", "2026-12-07"))
        self.assertFalse(spanish_episode(episodes["IvHKCY7hbhU"]["title"], "La promesa", ""))

    def test_amazon_es_links(self):
        from urllib.parse import unquote
        for book in self.data["books"]:
            url = book["amazonUrl"]
            self.assertTrue(url.startswith("https://www.amazon.es/s?"), url)
            self.assertIn(book["title"], unquote(url), book["slug"])
            self.assertIn(book["author"], unquote(url), book["slug"])

    def test_notebooklm_public_image_index(self):
        from pathlib import PurePosixPath
        images = ROOT / "biblioteca-montecristo" / "infografias"
        index = json.loads((images / "index.json").read_text(encoding="utf-8"))
        self.assertEqual(index["version"], 1)
        slugs = {b["slug"]: b for b in self.data["books"]}
        for slug, block in index["books"].items():
            self.assertIn(slug, slugs)
            paths = []
            if block.get("book"):
                paths.append(("libro", block["book"]))
            for vid, image_path in block.get("chapters", {}).items():
                self.assertIn(vid, {c["id"] for c in slugs[slug]["chapters"]})
                paths.append((vid, image_path))
            for volume in block.get("volumes", []):
                self.assertRegex(volume["id"], r"^tomo-[a-z0-9-]+$")
                self.assertEqual(volume["image"], f"./infografias/{slug}/{volume['id']}.png")
                paths.append((volume["id"], volume["image"]))
            if "evidence" in block:
                self.assertEqual(slug, "esto-no-existe")
                evidence = block["evidence"]
                pages = evidence if isinstance(evidence, list) else [{"id": "principales", "image": evidence}]
                self.assertTrue(pages)
                self.assertEqual(len({page["id"] for page in pages}), len(pages))
                overview = block.get("revisions", {}).get("libro", block["book"])
                overview_bytes = (ROOT / "biblioteca-montecristo" / overview.removeprefix("./")).read_bytes()
                for page in pages:
                    self.assertRegex(page["id"], r"^[a-z0-9-]+$")
                    prefix = f"./infografias/{slug}/datos-{page['id']}"
                    image_path = page["image"]
                    file = ROOT / "biblioteca-montecristo" / image_path.removeprefix("./")
                    data = file.read_bytes()
                    self.assertTrue(data.startswith(b"\x89PNG\r\n\x1a\n"), file)
                    self.assertEqual(image_path, f"{prefix}-{hashlib.sha256(data).hexdigest()[:12]}.png")
                    if isinstance(evidence, list):
                        self.assertTrue(page["label"].strip())
                        self.assertTrue(page["title"].strip())
                        self.assertEqual(data[16:24], overview_bytes[16:24], image_path)
            for vid, gallery in block.get("chapterPages", {}).items():
                self.assertIn(vid, block["chapters"])
                self.assertTrue(gallery["title"].strip())
                pages = gallery["supplements"]
                self.assertTrue(pages)
                self.assertEqual(len({page["id"] for page in pages}), len(pages))
                primary = block.get("revisions", {}).get(vid, block["chapters"][vid])
                site = images.parent
                primary_bytes = (site / primary.removeprefix("./")).read_bytes()
                for page in pages:
                    self.assertRegex(page["id"], r"^[a-z0-9-]+$")
                    self.assertTrue(page["title"].strip())
                    prefix = f"./infografias/{slug}/{vid}-{page['id']}"
                    path = page["image"]
                    self.assertRegex(path, rf"^{re.escape(prefix)}-[a-f0-9]{{12}}[.]png$")
                    data = (site / path.removeprefix("./")).read_bytes()
                    self.assertTrue(data.startswith(b"\x89PNG\r\n\x1a\n"), path)
                    self.assertEqual(path, f"{prefix}-{hashlib.sha256(data).hexdigest()[:12]}.png")
                    self.assertEqual(data[16:24], primary_bytes[16:24], path)
            originals = dict(paths)
            for name, image_path in block.get("revisions", {}).items():
                self.assertIn(name, originals)
                self.assertNotIn(name, {v["id"] for v in block.get("volumes", [])})
                prefix = originals[name].removesuffix(".png")
                self.assertRegex(image_path, rf"^{re.escape(prefix)}-[a-f0-9]{{12}}[.]png$")
                file = ROOT / "biblioteca-montecristo" / image_path.removeprefix("./")
                data = file.read_bytes()
                self.assertTrue(data.startswith(b"\x89PNG\r\n\x1a\n"), file)
                self.assertEqual(image_path, f"{prefix}-{hashlib.sha256(data).hexdigest()[:12]}.png")
            for name, image_path in paths:
                expected = f"./infografias/{slug}/{name}.png"
                self.assertEqual(image_path, expected)
                file = ROOT / "biblioteca-montecristo" / image_path.removeprefix("./")
                self.assertTrue(file.is_file(), file)
                self.assertEqual(file.read_bytes()[:8], bytes([137, 80, 78, 71, 13, 10, 26, 10]))

    def test_biblioteca_has_shared_logo_and_own_favicon(self):
        """The cover, header and tab all use the project's existing icon."""
        page = (ROOT / "biblioteca-montecristo" / "index.html").read_text(encoding="utf-8")
        stylesheet = (ROOT / "biblioteca-montecristo" / "styles.css").read_text(encoding="utf-8")
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        svg_path = ROOT / "project-icons" / "biblioteca-montecristo.svg"
        self.assertTrue(svg_path.is_file())
        svg = svg_path.read_text(encoding="utf-8")
        self.assertIn('viewBox="0 0 128 128"', svg)
        self.assertIn("<title", svg)
        icon_path = "/project-icons/biblioteca-montecristo.svg"
        self.assertIn('rel="icon" type="image/svg+xml" sizes="any" href="' + icon_path + '"', page)
        self.assertIn('class="brand-icon" src="' + icon_path + '"', page)
        self.assertIn('src="' + icon_path + '"', home)
        self.assertIn("IDEA <strong>LAB</strong> / BIBLIOTECA", page)
        self.assertIn("header .brand .brand-icon", stylesheet)
        self.assertIn("width:34px;height:34px;flex-basis:34px", stylesheet)

    def test_publication_counter_derived_from_image_manifest(self):
        page = (ROOT / "biblioteca-montecristo" / "index.html").read_text(encoding="utf-8")
        app = (ROOT / "biblioteca-montecristo" / "app.js").read_text(encoding="utf-8")
        css = (ROOT / "biblioteca-montecristo" / "styles.css").read_text(encoding="utf-8")
        self.assertIn('id="infographic-count"', page)
        self.assertIn('infografías publicadas', page)
        self.assertIn("Object.entries(visuals.books||{})", app)
        self.assertIn("bookEvidenceGraphics(slug,block.evidence).length", app)
        self.assertIn("Object.keys(block.chapters||{}).length", app)
        self.assertIn("'infographic-count').textContent=imageCount", app)
        self.assertIn(".hero-stat+.hero-stat", css)

    def test_web_assets(self):
        for item in ["index.html", "app.js", "styles.css", "catalogo.json", "infografias/index.json"]:
            self.assertTrue((ROOT / "biblioteca-montecristo" / item).is_file(), item)

if __name__ == "__main__":
    unittest.main()
