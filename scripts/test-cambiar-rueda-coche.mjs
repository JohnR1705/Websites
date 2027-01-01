// Pruebas de las funciones puras de es/guias/cambiar-rueda-coche/index.html
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("../es/guias/cambiar-rueda-coche/index.html", import.meta.url), "utf8");
const f = html.match(/\/\*<puras>\*\/([\s\S]*?)\/\*<\/puras>\*\//)[1];
const { cruz, secuencias, evaluar } = new Function(f + "\nreturn {cruz,secuencias,evaluar};")();
// 1. Orden en cruz, ejemplos resueltos de la pagina
assert.deepEqual(cruz(5), [1, 3, 5, 2, 4]); assert.deepEqual(cruz(4), [1, 3, 2, 4]); assert.deepEqual(cruz(6), [1, 4, 2, 5, 3, 6]);
// 2. Toda secuencia visita cada tuerca una vez
for (const n of [3, 4, 5, 6, 7, 8]) assert.deepEqual([...cruz(n)].sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i + 1));
// 3. Empezar en otra tuerca gira la secuencia; ambos sentidos
assert.deepEqual(secuencias(5, 2)[0], [2, 4, 1, 3, 5]); assert.deepEqual(secuencias(5, 1)[1], [1, 4, 2, 5, 3]);
// 4. Evaluar: inicio, bien, mal, fin
assert.equal(evaluar(5, []).estado, "inicio");
assert.deepEqual(evaluar(5, [1]).siguientes.sort(), [3, 4]);
assert.equal(evaluar(5, [1, 2]).estado, "mal");          // vecina: en circulo
assert.equal(evaluar(5, [1, 3, 5, 2]).estado, "ok");
assert.equal(evaluar(5, [1, 3, 5, 2, 4]).estado, "fin");
assert.equal(evaluar(5, [2, 5, 3, 1, 4]).estado, "fin"); // otro inicio y sentido
// 5. Cuatro y seis tuercas (opuestas primero)
assert.deepEqual(evaluar(4, [1]).siguientes, [3]); assert.equal(evaluar(4, [1, 2]).estado, "mal");
assert.equal(evaluar(6, [3, 6, 4, 1, 5, 2]).estado, "fin"); assert.equal(evaluar(6, [1, 2]).estado, "mal");
// 6. Peso y cabeceras
assert.ok(Buffer.byteLength(html) < 150 * 1024);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
assert.ok(html.includes("ca-pub-2830642800156066") && html.includes("G-230DP62TQ4"));
// 7. Sin cifras legales no verificadas ni par de apriete
assert.ok(!/\d+\s*(N·m|Nm|kgf)/i.test(html));
console.log("test-cambiar-rueda-coche: OK");
