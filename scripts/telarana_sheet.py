"""Importar textos públicos de La Telaraña. Nunca se ejecutan fórmulas ni HTML."""
import argparse, base64, hashlib, io, json, os, re, sys, time, unicodedata, urllib.request, urllib.parse
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).parent
REFERENCE = ROOT / "telarana-sheet-base.json"
HEADERS = {"Entidades": ["Entidad", "Tipo", "Descripción", "ID de entidad"],
           "Relaciones": ["Origen", "Relación", "Destino", "Descripción", "ID de relación"]}
EDITABLE = {"Entidades": (2,), "Relaciones": (1, 3)}
PUBLIC = "https://idealab2026.github.io/la-telarana/edicion.json"
MARK = "/* edicion-validada */[[],[]]"
def compact(x):
    return json.dumps(x, ensure_ascii=False, separators=(",",":"))
def fingerprint(parts):
    return base64.urlsafe_b64encode(hashlib.sha256(compact(parts).encode()).digest()[:16]).decode().rstrip("=")
def require(cond, msg):
    if not cond:
        raise ValueError(msg)
def read_url(url, max_size=12*1024**2):
    class Checked(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, new):
            parts=urllib.parse.urlsplit(new)
            require(parts.scheme=='https' and (parts.hostname=='docs.google.com' or
                (parts.hostname or '').endswith('.googleusercontent.com')), "Redirección inesperada")
            return super().redirect_request(req,fp,code,msg,headers,new)
    with urllib.request.build_opener(Checked()).open(url, timeout=35) as response:
        buf=response.read(max_size+1)
        require(len(buf)<=max_size,"Descarga excesiva")
        return buf

def read_sheet(raw):
    with ZipFile(io.BytesIO(raw)) as z:
        def xml(path):
            buf=z.read('xl/'+path)
            require(b'<!' not in buf, "XML no admitido")
            return ET.fromstring(buf)
        require(len(z.infolist())<150 and sum(f.file_size for f in z.infolist())<=65*1024**2,"Libro excesivo")
        rels={r.get("Id"):r.get("Target") for r in xml("_rels/workbook.xml.rels")}
        parts={s.get("name"):rels[s.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id")] for s in xml("workbook.xml").findall("./{*}sheets/{*}sheet")}
        words=["".join(t.text or "" for t in s.iterfind(".//{*}t")) for s in xml("sharedStrings.xml")]
        out={}
        for name,headers in HEADERS.items():
            f=parts[name].removeprefix('/xl/')
            require(re.fullmatch(r'worksheets/sheet[0-9]+\.xml',f),"No se reconoce la pestaña")
            rows=[]
            for row in xml(f).findall("./{*}sheetData/{*}row"):
                values=[""]*len(headers)
                for c in row.findall("{*}c"):
                    ref=c.get("r","")
                    require(re.fullmatch('[A-Z]+[0-9]+',ref),"Celda sin referencia")
                    require(c.find("{*}f") is None,f"{name} {ref} contiene una fórmula")
                    s=c.findtext("{*}v")
                    if s is None and c.find('{*}is') is None:continue
                    k=ord(ref[0])-65
                    require(k<len(headers) and ref[1:].isdigit(),f"{name} {ref} fuera de tabla")
                    require(c.get("t") in ("s","inlineStr","str"),f"{name} {ref} requiere texto")
                    if c.get("t")=="s":s=words[int(s)]
                    if c.get("t")=="inlineStr":s=''.join(t.text or "" for t in c.iterfind(".//{*}t"))
                    values[k]=unicodedata.normalize("NFC",s.replace("\r\n","\n").strip())
                if any(values):rows.append(values)
            require(rows and rows[0]==headers,f"Cabeceras alteradas en {name}")
            out[name]=rows[1:]
        return out

# Una huella por conjunto de columnas fijas y por campo editable. Las filas pueden ordenarse.
def signatures(name,row):
    editable=EDITABLE[name]
    return fingerprint([s for i,s in enumerate(row) if i not in editable]),[fingerprint(row[k]) for k in editable]
def baseline(data):
    return {name:dict(sorted(signatures(name,r) for r in data[name])) for name in HEADERS}
def valid_text(s,limit):
    require(isinstance(s,str) and 0<len(s)<=limit and s.strip()==s and
            not re.search(r'(^=|<[/!a-z]|[\x00-\x08\x0b-\x1f\u202a-\u202e]|/Users/|(?:docs|drive)\.google\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:ghp_|github_pat_)[a-z\d]{10,})',s,re.I),
            "Solo se admiten textos editoriales públicos sin código ni datos privados")
def changes(data,base):
    result=[]
    for name in HEADERS:
        pending=dict(base[name])
        edits=[]
        for num,row in enumerate(data[name],2):
            stamp,fields=signatures(name,row)
            prior=pending.pop(stamp,None)
            require(prior is not None,f"{name} fila {num}. Identificador duplicado o columna fija modificada")
            if fields==prior:continue
            updated=[row[j] if fields[k]!=prior[k] else None for k,j in enumerate(EDITABLE[name])]
            for j,s in zip(EDITABLE[name],updated):
                if s is not None:
                    try:valid_text(s,170 if j==1 else 6000)
                    except ValueError as ex:raise ValueError(f"{name} fila {num}. {ex}") from None
            edits.append([row[-1],*updated])
        require(not pending, f"Faltan {len(pending)} filas de {name}")
        result.append(sorted(edits))
    return result
def validate(data):
    require(isinstance(data,list) and len(data)==2,"Edición incompleta")
    for pos,rows in enumerate(data):
        require(isinstance(rows,list) and len(rows)<=50000,"Número de filas inválido")
        seen=set()
        for row in rows:
            require(isinstance(row,list) and len(row)==pos+2 and isinstance(row[0],str) and
                    re.fullmatch(r'[\w.:-]{1,350}',row[0]) and row[0] not in seen and any(row[1:]),"Edición no válida")
            seen.add(row[0])
            for i,s in enumerate(row[1:]):
                if s is not None:valid_text(s,170 if pos and not i else 6000)
    return data
def inject(dst,data):
    filename=dst/"index.html"
    page=filename.read_text()
    require(page.count(MARK)==1,"No se ha encontrado el punto de publicación")
    text=compact(validate(data))
    safe=text.replace("<",r"\u003c").replace(">",r"\u003e").replace("&",r"\u0026").replace("\u2028",r"\u2028").replace("\u2029",r"\u2029")
    filename.write_text(page.replace(MARK,safe))
    (dst/"edicion.json").write_text(text+"\n")

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--xlsx",type=Path)
    parser.add_argument("--publish",type=Path)
    parser.add_argument("--compare",action='store_true')
    args=parser.parse_args()
    base=json.loads(REFERENCE.read_text())
    if args.xlsx:
        data=changes(read_sheet(args.xlsx.read_bytes()),base)
    else:
        try:
            key=os.environ.get("TELARANA_SHEET_ID","")
            require(re.fullmatch(r"[\w-]{25,85}",key),"Falta configurar la hoja editorial")
            url="https://docs.google.com/spreadsheets/d/"+key+"/export?format=xlsx"
            for attempt in range(3):
                try:
                    data=changes(read_sheet(read_url(url)),base)
                    break
                except ValueError:raise
                except Exception:
                    if attempt==2:raise ValueError("No se pudo leer el libro. Se conserva la publicación anterior.") from None
                    time.sleep(6)
        except Exception:
            if not args.publish or args.compare:raise
            # Una hoja incorrecta no debe bloquear otros productos ni borrar las ediciones.
            print("::warning::No se ha podido validar la hoja. Se conserva la última edición publicada.")
            data=validate(json.loads(read_url(PUBLIC+"?t="+str(int(time.time())))))
    validate(data)
    print("Cambios editoriales:",len(data[0]),"entidades y",len(data[1]),"relaciones")
    if args.compare:
        live=validate(json.loads(read_url(PUBLIC+"?t="+str(int(time.time())))))
        changed=data!=live
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"],"a") as out: print("changed="+str(changed).lower(),file=out)
        print("Hay cambios" if changed else "Edición al día")
    if args.publish:inject(args.publish,data)

if __name__=="__main__":
    try:main()
    except Exception as exc:
        print(str(exc) if type(exc)==ValueError else "Falló la lectura o validación. Se conserva la publicación anterior.",file=sys.stderr)
        sys.exit(1)
