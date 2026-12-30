from telarana_sheet import changes, baseline, inject, validate, MARK, Path, network_rows, TABLES
from copy import deepcopy
from tempfile import TemporaryDirectory
import unittest

class Edicion(unittest.TestCase):
    def test_solo_publicar_y_orden_estable(self):
        red={name:[] for name in TABLES}
        red["Ideas"]=[["Publicar","titulo-b"],["Borrador","no-exportar"],["","sin-estado"],["Publicar","titulo-a"]]
        self.assertEqual(network_rows(red)["Ideas"],[["titulo-a"],["titulo-b"]])
        a=network_rows(red)
        red["Ideas"].reverse()
        self.assertEqual(a,network_rows(red))
    def setUp(self):
        self.book={'Entidades':[['A','Lugar','Ciudad','first'],['B','Persona','Autor','second']],
                   'Relaciones':[['A','Lugar natal','B','Nació aquí','r1']]}
        self.base=baseline(self.book)
    def test_orden(self):
        self.book['Entidades'].reverse()
        self.assertEqual(changes(self.book,self.base),[[],[]])
    def test_publicar(self):
        self.book['Entidades'][1][2]='Ensayista & autor'
        self.book['Relaciones'][0][1]='Nacimiento'
        self.book['Relaciones'][0][3]='Lugar de nacimiento'
        data=changes(self.book,self.base)
        self.assertEqual(data,[[['second','Ensayista & autor']],[['r1','Nacimiento','Lugar de nacimiento']]])
        with TemporaryDirectory() as folder:
            page=Path(folder)/"index.html"
            page.write_text("test("+MARK+");")
            inject(page.parent,data)
            self.assertNotIn(MARK,page.read_text())
            self.assertNotIn('&',page.read_text())
            self.assertIn('Ensayista & autor',(page.parent/"edicion.json").read_text())
    def test_rechazar(self):
        for value in ["", "=IMPORTXML()", "<script>", "https://drive.google.com/x", "a"*6001]:
            copy=deepcopy(self.book)
            copy["Entidades"][0][2]=value
            with self.assertRaises(ValueError):changes(copy,self.base)
        for column in [0,2,4]:
            copy=deepcopy(self.book)
            copy["Relaciones"][0][column]="Cambio"
            with self.assertRaises(ValueError):changes(copy,self.base)
        for extra in [[],self.book["Entidades"]*2]:
            with self.assertRaises(ValueError):changes(dict(self.book,Entidades=extra),self.base)
        with self.assertRaises(ValueError):validate([[['a','</script>']],[]])
if __name__=="__main__":unittest.main()
