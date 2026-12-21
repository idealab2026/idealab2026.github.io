// Homepage project cards must each show a real, same-origin icon asset.
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {fileURLToPath} from "node:url";
import path from "node:path";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const html=readFileSync(path.join(root,"index.html"),"utf8");
const items=[...html.matchAll(/<article class="card"><div class="cardtop with-project-icon"><div class="project-icon-title"><img src="([^"]+)"[^>]+><h3>([^<]+)<\/h3>/g)];
assert.equal(items.length,7,"All seven project cards must show a logo");
const names=["España en Datos","IDEA LAB en redes","PSICOHISTORIA","MIDAS",
  "Línea de la Historia","La Telaraña","La Biblioteca de Montecristo"];
for(const [i,name] of names.entries()){
 const item=items[i];
 assert.ok(item,`Missing icon in card ${name}`);
 assert.equal(item[2],name,`Unexpected project order ${name}`);
 const icon=item[1];
 assert.ok(icon.startsWith("/")&&!icon.startsWith("//"),`Asset must be hosted locally: ${icon}`);
 const relative=icon.slice(1);
 const file=path.join(root,relative);
 assert.ok(existsSync(file),`Missing icon asset ${relative}`);
 if(icon.endsWith(".svg")){
   const xml=readFileSync(file,"utf8");
   assert.match(xml,/<svg\s/);
   assert.match(xml,/viewBox="0 0 128 128"/);
   assert.match(xml,/<title/);
 }
}
assert.match(html,/\.project-icon-title img\{[^}]*width:60px;height:60px/);
assert.match(html,/@media\(max-width:620px\)/);
const channels=["https://x.com/IdeaLabES","https://www.instagram.com/idealabes/"];
const card=html.match(/<article class="card">[\s\S]*?<\/article>/g)?.find(item=>item.includes("<h3>IDEA LAB en redes</h3>"));
assert.ok(card?.includes("@IdeaLabES") && card.includes("@idealabes"),"Show both handles on the editorial card");
const nav=html.match(/<nav\b[\s\S]*?<\/nav>/)?.[0];
assert.ok(nav?.includes('aria-label="IDEA LAB en X"') && nav.includes('aria-label="IDEA LAB en Instagram"'),"Name both social icons for screen readers");
const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
assert.ok(footer?.includes("©"),"Keep the corporate copyright in the footer");
assert.doesNotMatch(footer,/<a\b|\brole=["']link["']/i,"Keep the homepage footer free of links");
for(const [name,section] of Object.entries({nav,card})){
 const links=[...section.matchAll(/<a\b[^>]*href="(https:\/\/(?:x\.com|(?:www\.)?instagram\.com)\/[^"]+)"[^>]*>/g)];
 assert.deepEqual(links.map(link=>link[1]),channels,name+" must link to the institutional X and Instagram accounts");
 for(const [tag] of links) assert.match(tag,/rel="noopener noreferrer"/);
}
assert.ok(html.includes('<meta name="twitter:site" content="@IdeaLabES">'));
console.log("OK: 7 project icons, institutional X and Instagram, local paths, SVG metadata, responsive styles");
