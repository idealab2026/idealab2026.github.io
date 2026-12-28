"""Add the pinned counter after packaging, without rewriting research or protected readers."""
from pathlib import Path
import base64
import hashlib
import re
import sys

PUBLIC = {"index.html", "arquitectura/index.html", "la-telarana/index.html",
          "la-telarana/ideas/index.html", "la-telarana/fuentes/index.html",
          "la-telarana/analisis-fuente/index.html", "la-telarana/investigaciones/index.html",
          "la-telarana/palantir/index.html", "linea-historia/index.html",
          "biblioteca-montecristo/index.html", "icsa/index.html", "icsa/privacidad.html"}
JS = "audiencia-v2.js"
ROOT = Path(__file__).resolve().parents[1]
PREFS = "preferencias-audiencia"

def package(folder):
    # La v1 sigue disponible para consumidores o HTML en caché con su firma original.
    script = (ROOT / JS).read_bytes()
    (folder / JS).write_bytes(script)
    sri = base64.b64encode(hashlib.sha384(script).digest()).decode()
    url = re.search(rb'const destination = "(https://script\.google\.com/macros/s/[\w-]+/exec)";', script)
    assert url, "Falta el receptor de categorías"
    tag = (f'<script defer src="/{JS}" integrity="sha384-{sri}" '
           'crossorigin="anonymous" referrerpolicy="no-referrer"></script>')
    html = {p.relative_to(folder).as_posix() for p in folder.rglob("*.html")}
    assert {name for name in html if not name.startswith("la-telarana/lectura/")} == PUBLIC
    assert not any((folder / f).exists() for f in ("data/traffic.json", "data/traffic-snapshot.json", "stats.js"))
    for name in sorted(html):
        path = folder / name
        before = path.read_bytes().decode("utf-8")
        assert JS not in before and "cloudflareinsights.com" not in before
        if name not in PUBLIC:
            assert "connect-src 'none'" in before
            continue
        page = before
        if name == "arquitectura/index.html":
            policy = "connect-src 'self';"
            assert page.count(policy) == 1
            allow = "connect-src 'self' " + url.group(1).decode() + " https://script.googleusercontent.com/macros/echo;"
            page = page.replace(policy, allow)
        assert page.count("</head>") == 1, name
        result = page.replace("</head>", tag + "</head>")
        assert result.count(tag) == 1 and result.replace(tag, "") == page
        path.write_bytes(result.encode("utf-8"))
    # Ajustes sin medición, sin formularios ni acceso de red desde JavaScript.
    prefdir = folder / PREFS
    prefdir.mkdir()
    for name in ("index.html", "preferencia.js"):
        data = (ROOT / PREFS / name).read_bytes()
        assert b"audiencia-v" not in data and b"script.google.com" not in data
        (prefdir / name).write_bytes(data)
    print(f"Audiencia · {len(PUBLIC)} páginas públicas, {len(html)-len(PUBLIC)} lectores sin conexión")

if __name__ == "__main__":
    assert sys.argv[1:] == ["dist"]
    package(Path("dist"))
