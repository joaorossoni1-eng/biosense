// Confere se o conteúdo editável (public/conteudo/*.json) está completo e coerente com o app.
// Rodar: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ICONES } from '../src/js/icones.js';
import { REGIOES } from '../src/js/boneco.js';

const ler = (nome) => JSON.parse(readFileSync(new URL(`../public/conteudo/${nome}.json`, import.meta.url), 'utf8'));
const { sensacoes, introducao, opcoesLivres } = ler('sensacoes');
const { regioes } = ler('regioes');
const { niveis } = ler('escala');

test('MVP: 6 sensações, 8 regiões do boneco + corpo todo, escala de 3 níveis', () => {
  assert.equal(sensacoes.length, 6);
  assert.equal(regioes.filter((r) => r.id !== 'corpo_todo').length, 8);
  assert.ok(regioes.some((r) => r.id === 'corpo_todo'));
  assert.deepEqual(niveis.map((n) => n.nivel), [1, 2, 3]);
});

test('sensações do guia do Grupo 5', () => {
  assert.deepEqual(sensacoes.map((s) => s.id).sort(), ['calor', 'cansaco', 'coceira', 'dor', 'fome', 'frio']);
});

test('cada sensação tem nome, frase, pictograma existente e texto do modo Descobrir', () => {
  for (const s of sensacoes) {
    assert.ok(s.nome && s.frase.startsWith('Eu sinto'), `frase de ${s.id}`);
    assert.ok(ICONES[s.icone], `pictograma "${s.icone}" de ${s.id} não existe em icones.js`);
    assert.ok(s.descobrir.titulo && s.descobrir.texto.length > 40, `Descobrir de ${s.id}`);
    assert.equal(typeof s.descobrir.revisado, 'boolean');
  }
});

test('regiões destacadas no Descobrir existem no boneco', () => {
  const validas = new Set([...REGIOES, 'corpo_todo']);
  for (const s of sensacoes) for (const r of s.descobrir.regioes) assert.ok(validas.has(r), `${s.id}: ${r}`);
});

test('ids das regiões batem com as malhas do boneco 3D', () => {
  const ids = regioes.map((r) => r.id).filter((id) => id !== 'corpo_todo').sort();
  assert.deepEqual(ids, [...REGIOES].sort());
});

test('escala: cor em hexadecimal e nomes pouco/médio/muito', () => {
  assert.deepEqual(niveis.map((n) => n.nome), ['Pouco', 'Médio', 'Muito']);
  for (const n of niveis) assert.match(n.cor, /^#[0-9A-F]{6}$/i);
});

test('respostas livres e introdução existem (não sei / não quero responder)', () => {
  assert.ok(opcoesLivres.naoSei.nome && opcoesLivres.naoQuero.texto);
  assert.ok(ICONES.naosei && ICONES.naoquero);
  assert.ok(introducao.texto.includes('pele') && introducao.texto.includes('cérebro'));
});

test('Descobrir não reduz todas as sensações a um único mecanismo', () => {
  const comNervos = sensacoes.filter((s) => /nervo/i.test(s.descobrir.texto)).length;
  assert.ok(comNervos < sensacoes.length, 'nem todo texto deve explicar por "nervos"');
});
