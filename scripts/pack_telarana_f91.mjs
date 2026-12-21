// Pages recibe una página autocontenida sin permisos de red para el lector.
// La edición llega ya cifrada. La compilación nunca recibe la contraseña.
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";

const dir = new URL("../la-telarana/lectura/f91-03/", import.meta.url);
const html = readFileSync(new URL("index.html", dir), "utf8");
const packet = readFileSync(new URL("capitulo.enc", dir));
const marker = '<template id="ciphertext"></template>';

// F91C03v1 | sal (16) | IV (12) | HTML cifrado | etiqueta GCM (16).
assert.equal(packet.length, 359366, "Longitud inesperada en F91");
assert(packet.subarray(0, 8).equals(Buffer.from("F91C03v1")), "Formato incorrecto en F91");
assert.equal(createHash("sha256").update(packet).digest("hex"),
 "4985d7f5c08b9c7b24616db3931f8b00b702cf843336fc815ca2a16d24d26086",
 "El paquete no coincide con la edición cifrada aprobada para F91");
assert.equal(html.split(marker).length, 2, "Falta el contenedor único de F91");
process.stdout.write(html.replace(marker, '<template id="ciphertext">' + packet.toString("base64") + '</template>'));
