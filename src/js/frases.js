// Lógica pura do BioSense: monta as frases do cartão e as cores do boneco.
// Não usa DOM nem 3D, por isso é testada em tests/ com `npm test`.

export const NAO_SEI = 'naosei';
export const MAX_ITENS = 4;

export const novoItem = () => ({ sensacao: null, regiao: null, nivel: null });

// Ordem das perguntas, escolhida pelo adulto (parecer técnico: personalização).
// 'oque' = O que sinto? → Onde? → Quanto?  (guia do Grupo 5, padrão)
// 'onde' = Onde? → O que sinto? → Quanto?
export const ORDENS = {
  oque: ['oque', 'onde', 'quanto'],
  onde: ['onde', 'oque', 'quanto']
};
export function sequencia(ordem) { return ORDENS[ordem] || ORDENS.oque; }
export function proximo(ordem, passo) {
  const seq = sequencia(ordem); const i = seq.indexOf(passo);
  return i < 0 ? seq[0] : (seq[i + 1] || 'resumo');
}
export function anterior(ordem, passo) {
  const seq = sequencia(ordem); const i = seq.indexOf(passo);
  return i > 0 ? seq[i - 1] : null;
}

// conteudo = { sensacoes, regioes, niveis, opcoesLivres } (vindos de public/conteudo/*.json)
export function criarFrases({ sensacoes, regioes, niveis, opcoesLivres }) {
  const LIVRE = opcoesLivres;
  const porId = (lista, id, campo = 'id') => lista.find((x) => x[campo] === id);

  const sens = (id) => (id === NAO_SEI ? { nome: LIVRE.naoSei.nome, icone: 'naosei' } : porId(sensacoes, id));
  const reg = (id) => (id === NAO_SEI ? { nome: LIVRE.naoSei.nome } : porId(regioes, id));
  const niv = (n) => (n === NAO_SEI ? null : porId(niveis, n, 'nivel'));

  // Frase de uma sensação do cartão. Ex.: "Eu sinto dor na barriga." + "Muito"
  function fraseItem(it) {
    if (it.ajuda) return { texto: LIVRE.ajuda.frase, nivel: '', n: null, ajuda: true };
    const s = porId(sensacoes, it.sensacao);
    const r = it.regiao && it.regiao !== NAO_SEI ? porId(regioes, it.regiao) : null;
    let texto = (s ? s.frase : 'Eu sinto alguma coisa') + (r ? ` ${r.frase}` : '') + '.';
    if (!s) texto += ' Não sei o que é.';
    if (it.regiao === NAO_SEI) texto += ' ' + LIVRE.naoConsigoLocalizar.fraseRegiao;
    const n = niv(it.nivel);
    return { texto, nivel: n ? n.nome : LIVRE.naoSei.fraseNivel, n };
  }

  // Cores do boneco no cartão: cada região na cor do seu nível (sem nível = cor de seleção).
  function coresDosItens(itens) {
    const cores = {};
    for (const it of itens) {
      if (it.ajuda || !it.regiao || it.regiao === NAO_SEI) continue;
      cores[it.regiao] = niv(it.nivel)?.cor || null;
    }
    return cores;
  }

  return { porId, sens, reg, niv, fraseItem, coresDosItens };
}
