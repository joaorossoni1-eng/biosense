// Confere os bonecos do Blender (public/modelos/*.glb) sem abrir o 3D: lê o JSON de dentro do GLB.
// Rodar: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { REGIOES } from '../src/js/boneco.js';

function lerGLB(nome) {
  const buf = readFileSync(new URL(`../public/modelos/${nome}`, import.meta.url));
  assert.equal(buf.toString('ascii', 0, 4), 'glTF', `${nome} não é um GLB`);
  const tamanho = buf.readUInt32LE(12);
  return JSON.parse(buf.toString('utf8', 20, 20 + tamanho));
}

for (const tipo of ['menino', 'menina']) {
  const gltf = lerGLB(`boneco-${tipo}.glb`);
  const nos = gltf.nodes.map((n) => n.name);

  test(`${tipo}: tem as 8 regiões com os nomes exatos`, () => {
    for (const r of REGIOES) assert.ok(nos.includes(r), `falta ${r}`);
  });

  test(`${tipo}: material da pele se chama "pele" (troca de tom)`, () => {
    assert.ok(gltf.materials.some((m) => m.name === 'pele'));
  });

  test(`${tipo}: detalhes do rosto marcados como fixo_ (não mudam de cor)`, () => {
    for (const d of ['fixo_olho_esq', 'fixo_olho_dir', 'fixo_boca', 'fixo_cabelo']) assert.ok(nos.includes(d), `falta ${d}`);
  });

  test(`${tipo}: sem compressão Draco (o app não tem o decodificador)`, () => {
    const ext = [...(gltf.extensionsUsed || []), ...(gltf.extensionsRequired || [])];
    assert.ok(!ext.includes('KHR_draco_mesh_compression'));
  });

  test(`${tipo}: leve (até ~30 mil triângulos)`, () => {
    let tri = 0;
    for (const m of gltf.meshes) for (const p of m.primitives) {
      const n = p.indices !== undefined ? gltf.accessors[p.indices].count : gltf.accessors[p.attributes.POSITION].count;
      tri += n / 3;
    }
    assert.ok(tri <= 30000, `${tri} triângulos`);
  });
}
