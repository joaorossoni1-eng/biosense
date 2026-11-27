// Testa o conteúdo e a lógica do módulo "Meu corpo está mudando". Rodar: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { embaralhar, checarPasso, falaDaCena } from '../src/js/meu-corpo.js';

const ler = (nome) => JSON.parse(readFileSync(new URL(`../public/conteudo/${nome}.json`, import.meta.url), 'utf8'));
const dados = ler('meu-corpo');
const cena = (id) => dados.cenas.find((c) => c.id === id);
const textoTodo = JSON.stringify(dados).toLowerCase();

test('seis cenas, na ordem do parecer', () => {
  assert.deepEqual(dados.cenas.map((c) => c.id), ['muda', 'oque-e', 'preparar', 'trocar', 'sentir', 'seguranca']);
  for (const c of dados.cenas) {
    assert.ok(c.titulo && c.textos.length, c.id);
    assert.equal(typeof c.revisado, 'boolean', `${c.id}: campo revisado`);
  }
});

test('menstruação apresentada como parte do corpo, não como doença ou machucado', () => {
  assert.match(cena('oque-e').textos.join(' '), /não é um machucado e não é uma doença/);
});

test('esquema com útero, ovários, endométrio e vagina; cada passo destaca uma parte que existe', () => {
  const it = cena('oque-e').interacao;
  assert.deepEqual(it.partes.map((p) => p.id).sort(), ['endometrio', 'ovarios', 'utero', 'vagina']);
  for (const p of it.passos) assert.ok(it.partes.some((x) => x.id === p.destaque), p.texto);
});

test('troca do absorvente: 6 passos, lavar as mãos no começo e no fim, lixo e não vaso', () => {
  const { passos } = cena('trocar').interacao;
  assert.equal(passos.length, 6);
  assert.match(passos[0], /Lavar as mãos/);
  assert.match(passos[5], /Lavar as mãos/);
  assert.ok(passos.some((p) => /lixo, não no vaso/.test(p)));
});

test('bolsinha tem itens que vão e itens que não vão', () => {
  const { itens } = cena('preparar').interacao;
  assert.ok(itens.filter((x) => x.vai === true).length >= 2);
  assert.ok(itens.some((x) => x.vai === false));
  for (const x of itens.filter((y) => y.vai === false)) assert.match(x.resposta, /Vamos tentar de outro jeito/);
});

test('o que posso sentir: corpo e sentimentos separados, e liga ao BioSense (dor na barriga)', () => {
  const it = cena('sentir').interacao;
  assert.deepEqual(it.grupos.map((g) => g.titulo), ['No corpo', 'Nos sentimentos']);
  assert.deepEqual([it.contar.sensacao, it.contar.regiao], ['dor', 'regiao_barriga']);
  const { sensacoes } = ler('sensacoes');
  const { regioes } = ler('regioes');
  assert.ok(sensacoes.some((s) => s.id === it.contar.sensacao));
  assert.ok(regioes.some((r) => r.id === it.contar.regiao));
});

test('segurança: privacidade, pedir ajuda e alerta para procurar um profissional', () => {
  const it = cena('seguranca').interacao;
  assert.ok(it.frases.some((f) => /privacidade/.test(f)));
  assert.ok(it.frases.some((f) => /ajuda/.test(f)));
  assert.match(it.alerta, /profissional de saúde/);
  assert.ok(it.pessoas.length >= 3);
});

test('linguagem: sem termos que assustam ou culpam', () => {
  for (const termo of ['nojo', 'sujeira', 'vergonha', 'perigoso', 'errado']) assert.ok(!textoTodo.includes(termo), termo);
});

test('não pede para contar experiências íntimas nem salva dados', () => {
  assert.ok(!/(conte|diga) (quando|como) foi/.test(textoTodo));
  assert.match(dados._sobre, /nada é salvo/);
});

test('ordenar: acerto avança, erro dá dica respeitosa sem perder o que já foi feito', () => {
  const passos = ['A', 'B', 'C'];
  let r = checarPasso(passos, [], 'B', 'Vamos tentar de outro jeito. Qual vem depois de');
  assert.equal(r.certo, false);
  assert.match(r.dica, /Qual vem primeiro/);
  r = checarPasso(passos, [], 'A', 'Vamos tentar de outro jeito. Qual vem depois de');
  assert.deepEqual(r.feitos, ['A']);
  r = checarPasso(passos, ['A'], 'C', 'Vamos tentar de outro jeito. Qual vem depois de');
  assert.equal(r.dica, 'Vamos tentar de outro jeito. Qual vem depois de “A”?');
  assert.deepEqual(r.feitos, ['A']);
  r = checarPasso(passos, ['A', 'B'], 'C', '');
  assert.equal(r.fim, true);
});

test('embaralhar mantém todos os itens e não deixa a resposta pronta', () => {
  const { passos } = cena('trocar').interacao;
  const m = embaralhar(passos);
  assert.deepEqual([...m].sort(), [...passos].sort());
  assert.notDeepEqual(m, passos);
});

test('fala da cena inclui título e instrução', () => {
  const f = falaDaCena(cena('muda'));
  assert.equal(f[0], 'Meu corpo muda');
  assert.ok(f.includes('Toque em cada cartão para ouvir.'));
});
