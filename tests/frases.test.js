// Testa a lógica do cartão final (src/js/frases.js). Rodar: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { criarFrases, NAO_SEI, novoItem, sequencia, proximo, anterior } from '../src/js/frases.js';

const ler = (nome) => JSON.parse(readFileSync(new URL(`../public/conteudo/${nome}.json`, import.meta.url), 'utf8'));
const { sensacoes, opcoesLivres } = ler('sensacoes');
const { regioes } = ler('regioes');
const { niveis } = ler('escala');
const { fraseItem, coresDosItens } = criarFrases({ sensacoes, regioes, niveis, opcoesLivres });

test('frase completa: dor na barriga, muito', () => {
  const f = fraseItem({ sensacao: 'dor', regiao: 'regiao_barriga', nivel: 3 });
  assert.equal(f.texto, 'Eu sinto dor na barriga.');
  assert.equal(f.nivel, 'Muito');
});

test('corpo todo', () => {
  assert.equal(fraseItem({ sensacao: 'frio', regiao: 'corpo_todo', nivel: 1 }).texto, 'Eu sinto frio no corpo todo.');
});

test('"não sei" em todas as etapas gera frase sem inventar resposta', () => {
  const f = fraseItem({ sensacao: NAO_SEI, regiao: NAO_SEI, nivel: NAO_SEI });
  assert.equal(f.texto, 'Eu sinto alguma coisa. Não sei o que é. Não consigo mostrar onde.');
  assert.equal(f.nivel, 'Não sei quanto.');
  assert.equal(f.n, null);
});

test('não consigo localizar, mas sei o quê e quanto', () => {
  const f = fraseItem({ sensacao: 'cansaco', regiao: NAO_SEI, nivel: 2 });
  assert.equal(f.texto, 'Eu sinto cansaço. Não consigo mostrar onde.');
  assert.equal(f.nivel, 'Médio');
});

test('mais de uma sensação: cada região na cor do seu nível', () => {
  const cores = coresDosItens([
    { sensacao: 'dor', regiao: 'regiao_barriga', nivel: 3 },
    { sensacao: 'coceira', regiao: 'regiao_bracos', nivel: 1 },
    { sensacao: 'fome', regiao: NAO_SEI, nivel: 2 }
  ]);
  assert.deepEqual(cores, { regiao_barriga: '#D9694F', regiao_bracos: '#8CC7A6' });
});

test('nível "não sei" acende a região com a cor de seleção (null)', () => {
  assert.deepEqual(coresDosItens([{ sensacao: 'dor', regiao: 'regiao_cabeca', nivel: NAO_SEI }]), { regiao_cabeca: null });
});

test('novoItem começa vazio', () => {
  assert.deepEqual(novoItem(), { sensacao: null, regiao: null, nivel: null });
});

test('"Preciso de ajuda" vira uma linha do cartão e não pinta o boneco', () => {
  const f = fraseItem({ ajuda: true });
  assert.equal(f.texto, 'Preciso de ajuda para explicar o que sinto.');
  assert.deepEqual(coresDosItens([{ ajuda: true }]), {});
});

test('ordem padrão (guia do Grupo 5): o que sinto → onde → quanto', () => {
  assert.deepEqual(sequencia('oque'), ['oque', 'onde', 'quanto']);
  assert.equal(proximo('oque', 'oque'), 'onde');
  assert.equal(proximo('oque', 'quanto'), 'resumo');
  assert.equal(anterior('oque', 'oque'), null);
});

test('ordem alternativa (parecer): onde → o que sinto → quanto', () => {
  assert.deepEqual(sequencia('onde'), ['onde', 'oque', 'quanto']);
  assert.equal(proximo('onde', 'onde'), 'oque');
  assert.equal(proximo('onde', 'oque'), 'quanto');
  assert.equal(anterior('onde', 'quanto'), 'oque');
  assert.equal(anterior('onde', 'onde'), null);
});

test('ordem desconhecida volta para o padrão', () => {
  assert.deepEqual(sequencia('xyz'), ['oque', 'onde', 'quanto']);
});
