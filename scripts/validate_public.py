#!/usr/bin/env python3
"""Fail closed before publishing a static institutional web."""
from pathlib import Path
from html.parser import HTMLParser
import re, sys, json

ROOT = Path(__file__).resolve().parents[1]
required = ("la-telarana/investigaciones/palantir.webp", "index.html", "stats.js", "data/traffic.json", "data/traffic-snapshot.json", "favicon.svg", "logo-idea-lab.svg", "social-preview.svg", "linea-historia/index.html", "linea-historia/favicon.png", "linea-historia/data.json", "linea-historia/country-links.json", "linea-historia/world-110m.json", "la-telarana/index.html", "la-telarana/ideas/index.html", "la-telarana/fuentes/index.html", "la-telarana/analisis-fuente/index.html", "la-telarana/lectura/f91-03/index.html", "la-telarana/lectura/f91-03/lector.css", "la-telarana/lectura/f91-03/lector.js", "la-telarana/ideas/data.js", "la-telarana/palantir.js", "la-telarana/palantir/index.html", "la-telarana/investigaciones/index.html", "la-telarana/palantir/estudio.css", "la-telarana/palantir/mapa.js", "biblioteca-montecristo/index.html", "biblioteca-montecristo/app.js", "biblioteca-montecristo/styles.css", "biblioteca-montecristo/catalogo.json", "biblioteca-montecristo/infografias/index.json", "icsa/index.html", "icsa/privacidad.html")
f91_readers = ("la-telarana/lectura/f91-04/", "la-telarana/lectura/f91-05/")
required += tuple(folder + asset for folder in f91_readers for asset in ("index.html", "lector.css", "lector.js"))
errors = [f"Missing public asset: {file}" for file in required if not (ROOT / file).is_file()]
html = (ROOT / "index.html").read_text(encoding="utf-8") if (ROOT / "index.html").exists() else ""
class Scanner(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ("a", "img", "link", "script"):
            val = attrs.get("href") or attrs.get("src", "")
            if val: self.links.append(val)
scanner = Scanner()
scanner.feed(html)
for link in scanner.links:
    if link.startswith("/") and link not in ("/",):
        if not ((ROOT / link.lstrip("/")).is_file() or (ROOT / link.lstrip("/") / "index.html").is_file()):
            errors.append("Missing local asset: " + link)
for token in ("segundo-cerebro", "tfm", "tfg", "personal_mamg", "mamg97", "gmail.com", "cloudflare", "worker", "drive.google.com"):
    # Do not echo any matched private data in errors or action logs.
    if token in html.lower(): errors.append("Unapproved source identity marker detected")
allowed_html = {"arquitectura/index.html", "index.html", "linea-historia/index.html", "la-telarana/index.html", "la-telarana/ideas/index.html", "la-telarana/fuentes/index.html", "la-telarana/analisis-fuente/index.html", "la-telarana/lectura/f91-03/index.html", "la-telarana/palantir/index.html", "la-telarana/investigaciones/index.html", "biblioteca-montecristo/index.html", "icsa/index.html", "icsa/privacidad.html"}
allowed_html.update(folder + "index.html" for folder in f91_readers)
found_html = {str(path.relative_to(ROOT)) for path in ROOT.rglob("*.html") if ".git" not in path.parts}
if found_html != allowed_html: errors.append("Unexpected or missing HTML page in public distribution")
for page in ("icsa/index.html", "icsa/privacidad.html"):
    file = ROOT / page
    if file.is_file():
        body = file.read_text(encoding="utf-8")
        if "/icsa/privacidad.html" not in body or "https://www.googleapis.com/auth/drive.file" not in body:
            errors.append("Incomplete ICSA OAuth transparency page")
        if any(token in body.lower() for token in ("mamg97", "segundo-cerebro", "m.mayorgr", "personal_mamg")):
            errors.append("Unapproved identity marker in ICSA page")

if (ROOT / "data/traffic.json").exists():
    try:
        stats=json.loads((ROOT / "data/traffic.json").read_text(encoding="utf-8"))
        if stats.get("schema") != 1 or stats.get("status") not in ("unconfigured","unavailable","verified"):
            errors.append("Invalid aggregate statistics schema")
        if not isinstance(stats.get("days"),list) or len(stats["days"])>45:
            errors.append("Invalid aggregate statistics days")
        for row in stats.get("days", []):
            if sorted(row.keys()) != ["day","values"]:
                errors.append("Unexpected traffic data fields")
            if set(row.get("values",{})) != {"observatorio","midas","psicohistoria"}:
                errors.append("Unexpected product grouping")
            for point in row.get("values", {}).values():
                if sorted(point.keys()) != ["pageViews","visits"] or any(type(v)!=int or v<0 for v in point.values()):
                    errors.append("Invalid aggregate metric values")
        if stats.get("status") in ("unconfigured","unavailable") and stats.get("days"):
            errors.append("Unavailable metric provider cannot publish readings")
    except (ValueError,KeyError,AttributeError,TypeError):
        errors.append("Invalid aggregate statistics JSON")

if (ROOT / "data/traffic-snapshot.json").exists():
    try:
        snapshot=json.loads((ROOT / "data/traffic-snapshot.json").read_text(encoding="utf-8"))
        if set(snapshot) != {"schema","status","observationDate","period","source","values"}:
            errors.append("Unexpected snapshot fields")
        if snapshot.get("schema") != 1 or snapshot.get("status") != "manual_verified_snapshot":
            errors.append("Unverified snapshot")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", snapshot.get("observationDate", "")):
            errors.append("Invalid snapshot date")
        values=snapshot.get("values")
        if not isinstance(values,dict) or not set(values).issubset({"observatorio","midas","psicohistoria"}):
            errors.append("Invalid snapshot products")
        else:
            for point in values.values():
                if set(point) != {"visits","pageViews"} or any(type(v)!=int or v<0 for v in point.values()):
                    errors.append("Invalid snapshot metrics")
    except (ValueError,TypeError,AttributeError,KeyError):
        errors.append("Invalid snapshot JSON")


# Validate imported historic data contract without publishing upstream Drive identities.
history = ROOT / "linea-historia/data.json"
if history.is_file():
    try:
        doc = json.loads(history.read_text(encoding="utf-8"))
        rows = doc.get("items")
        if doc.get("version") not in (1, 2) or not isinstance(rows, list) or not (1000 <= len(rows) <= 10000):
            errors.append("Unexpected history import format or cardinality")
        elif any(not isinstance(r, dict) or not all(k in r for k in ("id", "y", "t", "c")) for r in rows):
            errors.append("Invalid history record")
    except (ValueError, TypeError, AttributeError):
        errors.append("Invalid history JSON")


# Historical-country links must reference existing records and modern map units.
country_file=ROOT / "linea-historia/country-links.json"
world_file=ROOT / "linea-historia/world-110m.json"
if country_file.is_file() and world_file.is_file() and history.is_file():
    try:
        links=json.loads(country_file.read_text(encoding="utf-8"))
        world=json.loads(world_file.read_text(encoding="utf-8"))
        historical=json.loads(history.read_text(encoding="utf-8"))
        ids={r["id"] for r in historical["items"] if isinstance(r,dict) and "id" in r}
        features=world.get("features",[])
        codes={r.get("id") for r in features if isinstance(r,dict)}
        entries=links.get("links")
        if (links.get("schema") != 1 or
            not isinstance(entries,dict) or
            not 10 <= len(entries) <= len(ids) or
            not isinstance(features,list) or
            not 140 <= len(features) <= 250):
            errors.append("Invalid world map or country index cardinality")
        elif any(k not in ids or
                 not isinstance(v,dict) or
                 v.get("basis") not in ("mención título","mención ficha original","contexto histórico orientativo") or
                 not isinstance(v.get("p"),list) or
                 not 1 <= len(v["p"]) <= 40 or
                 len(v["p"])!=len(set(v["p"])) or
                 any(code not in codes for code in v["p"])
                 for k,v in entries.items()):
            errors.append("Country links refer to unknown records or geography")
        if world.get("type")!="FeatureCollection" or not isinstance(world.get("metadata"),dict):
            errors.append("Invalid historical map provenance")
    except (ValueError, KeyError, AttributeError, TypeError):
        errors.append("Invalid country association or map JSON")


for path in ROOT.rglob("*"):
    if not path.is_file() or ".git" in path.parts: continue
    if path.suffix in (".json", ".js", ".md", ".html", ".svg", ".yml", ".yaml", ".txt"):
        text = path.read_text(encoding="utf-8", errors="replace")
        for p in (r"-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----", r"github_pat_[A-Za-z0-9_]{20,}", r"ghp_[A-Za-z0-9]{30,}"):
            if re.search(p, text): errors.append("Sensitive credential pattern")
if errors:
    print("PUBLICATION AUDIT FAILED:", *errors, sep="\n- ")
    sys.exit(1)
print("OK: static public assets, identity boundary and credentials gate")
