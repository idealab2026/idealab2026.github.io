"""Public architecture permits only its fixed, read-only data explorer."""
from pathlib import Path
from html.parser import HTMLParser

root=Path(__file__).resolve().parents[1]
html=(root/"arquitectura/index.html").read_text()

class Check(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_script=False
        self.scripts=0
        self.inputs=0
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        assert tag not in ("form","iframe","object","embed"),tag
        assert not any(k.startswith("on") for k in attrs)
        if tag=="script":
            assert attrs=={"defer":None,"src":"./data-explorer.js"},attrs
            self.scripts+=1
            self.in_script=True
        if tag=="input":
            assert attrs.get("id")=="dataset-search" and attrs.get("type")=="search" and attrs.get("maxlength")=="120",attrs
            assert set(attrs)<={"id","type","maxlength","placeholder"},attrs
            self.inputs+=1
        for k in ("href","src"):
            v=attrs.get(k)
            if v:assert v=="./data-explorer.js" or v.startswith("/") or v.startswith("https://idealab2026.github.io/") or v.startswith("https://github.com/idealab2026/"),v
    def handle_data(self,data):
        if self.in_script: assert not data.strip(),"inline script"
    def handle_endtag(self,tag):
        if tag=="script": self.in_script=False

check=Check();check.feed(html)
assert check.scripts==1 and check.inputs==1 and not check.in_script
for token in ("localhost","127.0.0.1","x-api-key","observer_key","/v1/generate","gmail.com","mamg97","segundo-cerebro"):
    assert token not in html.lower()
assert "form-action 'none'" in html and "script-src 'self'" in html and "connect-src 'self'" in html
assert "no tráfico de visitantes" in html
assert "46137957980" in html and "46138552564" in html
# La portada ya no muestra Arquitectura por decisión editorial; la ruta directa sigue validándose.
assert 'href="/arquitectura/"' not in (root/"index.html").read_text()
assert (root/"infrastructure/gateway/app/architecture.html.txt").exists()
assert not (root/"infrastructure/gateway/app/architecture.html").exists()
script=(root/"arquitectura/data-explorer.js").read_text()
assert 'const BASE="/idealab-data/v1/"' in script
for forbidden in ("innerHTML","outerHTML","document.write","eval(","WebSocket","XMLHttpRequest","localStorage","https://"):
    assert forbidden not in script,forbidden

for fragment in ('<script>alert(1)</script>','<script src="https://example.org/x.js"></script>',
                 '<input type="password">','<form action="/"></form>','<div onclick="x()"></div>'):
    try: Check().feed(fragment)
    except AssertionError: continue
    raise AssertionError("Contenido no admitido pasó el filtro")
print("Public architecture: fixed local explorer, no forms or inline code")
