"""Contract of the shipped HTML, including explicit privacy boundaries."""
from pathlib import Path
import tempfile
import unittest
from package_audience import PUBLIC, JS, package

ROOT = Path(__file__).resolve().parents[1]
class Audience(unittest.TestCase):
    def test_artifact(self):
        with tempfile.TemporaryDirectory() as tmp:
            dist = Path(tmp)
            (dist/JS).write_bytes((ROOT/JS).read_bytes())
            inputs = {}
            for name in PUBLIC | {str(p.relative_to(ROOT)) for p in (ROOT/"la-telarana/lectura").glob("*/index.html")}:
                target = dist/name
                target.parent.mkdir(parents=True, exist_ok=True)
                inputs[name] = (ROOT/name).read_bytes()
                target.write_bytes(inputs[name])
            self.assertGreater(len(inputs), len(PUBLIC))
            package(dist)
            for name, previous in inputs.items():
                current = (dist/name).read_text()
                if name in PUBLIC:
                    self.assertEqual(current.count('/audiencia-v2.js"'), 1)
                    self.assertIn('integrity="sha384-', current)
                    self.assertIn('referrerpolicy="no-referrer"', current)
                else:
                    self.assertEqual((dist/name).read_bytes(), previous)
            self.assertEqual((dist/JS).read_bytes(), (ROOT/JS).read_bytes())
            prefs = (dist/"preferencias-audiencia"/"index.html").read_text()
            self.assertIn("connect-src 'none'", prefs)
            self.assertNotIn("audiencia-v", prefs)
            self.assertTrue((dist/"preferencias-audiencia"/"preferencia.js").is_file())
            with self.assertRaises(AssertionError):
                package(dist)

    def test_no_public_report(self):
        yml = (ROOT/".github/workflows/pages.yml").read_text()
        self.assertNotIn("IDEALAB_CF_", yml)
        self.assertNotIn("build_traffic", yml)
        self.assertNotIn("stats-dashboard", (ROOT/"index.html").read_text())
        self.assertTrue(yml.index("package-telarana.mjs dist") < yml.index("package_audience.py dist") < yml.index("upload-pages-artifact"))
