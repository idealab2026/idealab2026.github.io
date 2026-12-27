// Control de impresión y de la trama tipográfica, también en sustituciones manuales.
// La muestra es el texto @IdeaLabES negro sobre blanco, exportado por el compositor
// con --patron. Comparar tinta y papel contiguos evita confundir la firma del PNG
// o una esquina rotulada con la marca de agua de toda la hoja.
import assert from "node:assert/strict";
import fs from "node:fs";
import {inflateSync} from "node:zlib";

export function checkA4(width, height, label) {
    const short = Math.min(width,height), long = Math.max(width,height);
    assert(short >= 1440 && Math.abs(long - short * 297/210) <= 1,
        label + " · Se requiere A4 vertical u horizontal, 210 × 297 mm, con lado corto de al menos 1440 px");
}

// Los filtros de PNG se aplican por separado a cada componente. Basta el verde
// para medir la diferencia de luminosidad local entre un trazo y su contorno.
function green(rows, w, h, stride) {
    const out = Buffer.alloc(w*h);
    for (let y=0, j=0; y<h; y++) {
        const start = y*(w*stride+1), filter = rows[start];
        assert(filter <= 4, "Filtro PNG desconocido");
        for (let x=0, i=start+2; x<w; x++, i+=stride, j++) {
            const a = x ? out[j-1] : 0, b = y ? out[j-w] : 0;
            let add = 0;
            if (filter === 1) add = a;
            if (filter === 2) add = b;
            if (filter === 3) add = (a+b) >>> 1;
            if (filter === 4) {
                const c = x && y ? out[j-w-1] : 0;
                const da = Math.abs(b-c), db = Math.abs(a-c), dc = Math.abs(a+b-c-c);
                add = da <= db && da <= dc ? a : db <= dc ? b : c;
            }
            out[j] = rows[i]+add;
        }
    }
    return out;
}

function sample() {
    const png = fs.readFileSync(new URL("./telarana-watermark.png",import.meta.url));
    assert(png.readUInt32BE(16)===200 && png.readUInt32BE(20)===96 && png[25]===6);
    const chunks = [];
    for (let offset=8; offset<png.length;) {
        const size = png.readUInt32BE(offset);
        if (png.toString("ascii",offset+4,offset+8)==="IDAT") chunks.push(png.subarray(offset+8,offset+8+size));
        offset += size+12;
    }
    const mask = green(inflateSync(Buffer.concat(chunks)),200,96,4);
    const points = [];
    // Solo el interior de los glifos. El muestreo evita los bordes suavizados.
    for (let i=0; i<mask.length; i++) {
        if ([0,-1,1,-200,200].some(d=>mask[i+d]>40)) continue;
        const d = [6,-6,1200,-1200].find(k=>[0,-1,1,-200,200].every(v=>mask[i+k+v]>225));
        if (d) points.push([i%200-99.5, Math.floor(i/200)-47.5, (i+d)%200-99.5, Math.floor((i+d)/200)-47.5]);
    }
    assert(points.length>200,"Muestra de marca de agua incompleta");
    return points;
}
const glyphs = sample();

export function checkBackground(rows,width,height,channels,label) {
    checkA4(width,height,label);
    const pixels = green(rows,width,height,channels);
    const scale = Math.max(1,Math.min(width,height)/1800);
    const zones = Array.from({length:9},()=>({tiles:0, marked:0}));
    // Cada posición completa de la retícula cuenta una sola vez. Exigir varios
    // aciertos por tercio horizontal y vertical deja margen para las ilustraciones.
    for (let y=74,row=0; y+48<=height/scale; y+=152,row++) {
        for (let x=row%2 ? 286 : 128; x+100<=width/scale; x+=316) {
            const zone = zones[Math.floor(y*scale*3/height)*3+Math.floor(x*scale*3/width)];
            const at = (u,v)=>pixels[Math.floor((y+v)*scale)*width+Math.floor((x+u)*scale)];
            let score=0;
            for (const [u,v,a,b] of glyphs) {
                // Acotar el peso de los trazos del texto, más oscuros que el fondo.
                score += Math.min(24, Math.max(-24, at(a,b)-at(u,v)));
            }
            zone.tiles++;
            if (Math.abs(score)/glyphs.length >= 5) zone.marked++;
        }
    }
    for (const [i,z] of zones.entries()) {
        assert(z.marked >= Math.max(2,z.tiles*0.50),
            label+" · Falta la trama @IdeaLabES en el sector "+(i+1)+" ("+z.marked+"/"+z.tiles+")");
    }
    return zones;
}
