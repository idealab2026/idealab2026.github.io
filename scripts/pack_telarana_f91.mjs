// Pages recibe una página autocontenida sin permisos de red para el lector.
// La edición llega ya cifrada. La compilación nunca recibe la contraseña.
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";

const chapters = {
  "03": [
    359366,
    "4985d7f5c08b9c7b24616db3931f8b00b702cf843336fc815ca2a16d24d26086"
  ],
  "04": [
    895422,
    "477c87299614e6ce9053c6d3f0de9336004be9902b315b525743c65f0cc2090e"
  ],
  "05": [
    872958,
    "ecceffd9728f67fa0ca06f9bf29e0bee380ded5f432c939886cc7bec6092fc4c"
  ],
  "06": [
    258100,
    "65be90bbbc106b39f501b2afb706eb6bb0cdb90893f42b34b5f8add99a4468ef"
  ]
};
const chapter = process.argv[2] ?? "03";
assert(Object.hasOwn(chapters,chapter),"Capítulo de F91 desconocido");
const [size,expected] = chapters[chapter];
const dir = new URL("../la-telarana/lectura/f91-"+chapter+"/", import.meta.url);
const html = readFileSync(new URL("index.html", dir), "utf8");
const packet = readFileSync(new URL("capitulo.enc", dir));
const marker = '<template id="ciphertext"></template>';

// F91Cnnv1 | sal (16) | IV (12) | HTML cifrado | etiqueta GCM (16).
assert.equal(packet.length, size, "Longitud inesperada en F91");
assert(packet.subarray(0, 8).equals(Buffer.from("F91C"+chapter+"v1")), "Formato incorrecto en F91");
assert.equal(createHash("sha256").update(packet).digest("hex"),
 expected,
 "El paquete no coincide con la edición cifrada aprobada para F91");
assert.equal(html.split(marker).length, 2, "Falta el contenedor único de F91");
process.stdout.write(html.replace(marker, '<template id="ciphertext">' + packet.toString("base64") + '</template>'));
