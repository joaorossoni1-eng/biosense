import '../css/estilo.css';
import { Boneco, PELES } from './boneco.js';
import { ICONES, ICONES_UI, bolinhas, miniBoneco } from './icones.js';
import { falar, parar, ligarSom, somLigado, diagnosticoVoz } from './voz.js';

const $ = (s, el = document) => el.querySelector(s);

// ---------- conteúdo (JSON editável pela equipe de Biomedicina) ----------
async function carregar(nome) {
  const r = await fetch(new URL(`conteudo/${nome}.json`, document.baseURI));
  return r.json();
}
const [conteudoSens, { regioes }, { niveis }] = await Promise.all([
  carregar('sensacoes'), carregar('regioes'), carregar('escala')
]);
const { sensacoes, introducao, opcoesLivres } = conteudoSens;
const NAO_SEI = 'naosei';
const LIVRE = opcoesLivres;
const porId = (lista, id, campo = 'id') => lista.find((x) => x[campo] === id);
const MAX_ITENS = 4;

// ---------- estado ----------
// Nada disso é salvo: some ao fechar a página.
const novoItem = () => ({ sensacao: null, regiao: null, nivel: null });
const estado = { modo: 'contar', passo: 'oque', atual: novoItem(), itens: [], descobrir: null };
const PASSOS = [
  { id: 'oque', rotulo: 'O que sinto?' },
  { id: 'onde', rotulo: 'Onde?' },
  { id: 'quanto', rotulo: 'Quanto?' }
];

// ---------- cena 3D ----------
let ajustesSalvos = null;
try { ajustesSalvos = JSON.parse(localStorage.getItem('biosense-ajustes') || 'null'); } catch {}

const boneco = new Boneco($('#cena'), {
  tipo: ajustesSalvos?.tipo || 'menino',
  pele: Number.isInteger(ajustesSalvos?.pele) ? ajustesSalvos.pele : 1,
  aoSelecionar: (reg) => {
    if (estado.modo === 'contar' && estado.passo === 'onde') escolher('regiao', reg);
  }
});

// ---------- ajustes ----------
const btnSom = $('#btn-som');
const btnMov = $('#btn-movimento');
function pintarAjustes() {
  btnSom.innerHTML = somLigado() ? ICONES_UI.som : ICONES_UI.semSom;
  btnSom.setAttribute('aria-pressed', somLigado());
  btnSom.setAttribute('aria-label', somLigado() ? 'Som ligado. Toque para desligar' : 'Som desligado. Toque para ligar');
  btnSom.title = somLigado() ? 'Som ligado' : 'Som desligado';
  btnMov.innerHTML = boneco.movimento ? ICONES_UI.movimento : ICONES_UI.semMovimento;
  btnMov.setAttribute('aria-pressed', boneco.movimento);
  btnMov.setAttribute('aria-label', boneco.movimento ? 'Movimento ligado. Toque para parar' : 'Movimento parado. Toque para ligar');
  btnMov.title = boneco.movimento ? 'Movimento ligado' : 'Movimento parado';
  document.documentElement.classList.toggle('sem-movimento', !boneco.movimento);
}
btnSom.onclick = () => { ligarSom(!somLigado()); pintarAjustes(); salvarAjustes(); };
btnMov.onclick = () => { boneco.movimento = !boneco.movimento; pintarAjustes(); salvarAjustes(); };
$('#btn-info').innerHTML = ICONES_UI.info;
$('#btn-info').onclick = () => { parar(); $('#dlg-info').showModal(); };
$('#btn-testar-som').onclick = () => {
  if (!somLigado()) { ligarSom(true); pintarAjustes(); salvarAjustes(); }
  const d = diagnosticoVoz();
  $('#diag-som').textContent = d.texto;
  falar('Olá! Eu sou o BioSense. Se você está me ouvindo, o som está funcionando.');
};
$('#girar-esq').innerHTML = ICONES_UI.esquerda;
$('#girar-dir').innerHTML = ICONES_UI.direita;
$('#girar-esq').onclick = () => boneco.girar(-Math.PI / 2);
$('#girar-dir').onclick = () => boneco.girar(Math.PI / 2);

// preferências do aparelho (som, movimento, boneco) — nenhum dado da criança
function salvarAjustes() {
  try {
    localStorage.setItem('biosense-ajustes', JSON.stringify({
      som: somLigado(), mov: boneco.movimento, tipo: boneco.tipo, pele: boneco.pele
    }));
  } catch {}
}
if (ajustesSalvos) { ligarSom(ajustesSalvos.som); boneco.movimento = ajustesSalvos.mov; }
pintarAjustes();

// ---------- aparência do boneco: menino/menina e tom de pele ----------
const peles = $('#peles');
peles.innerHTML = PELES.map((c, i) =>
  `<button class="pele" data-pele="${i}" style="--pele:${c}" aria-label="Tom de pele ${i + 1}" aria-pressed="false"></button>`).join('');
function pintarAparencia() {
  document.querySelectorAll('.tipo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tipo === boneco.tipo));
  document.querySelectorAll('.pele').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.pele) === boneco.pele));
}
document.querySelectorAll('.tipo').forEach((b) => {
  b.onclick = () => {
    boneco.trocarTipo(b.dataset.tipo);
    pintarAparencia(); salvarAjustes();
    falar(b.textContent); avisar(`Boneco: ${b.textContent}`);
  };
});
peles.addEventListener('click', (e) => {
  const b = e.target.closest('.pele');
  if (!b) return;
  boneco.trocarPele(Number(b.dataset.pele));
  pintarAparencia(); salvarAjustes();
  avisar(`Tom de pele ${Number(b.dataset.pele) + 1}`);
});
pintarAparencia();

// ---------- modos ----------
document.querySelectorAll('.modo').forEach((b) => { b.onclick = () => trocarModo(b.dataset.modo); });
function trocarModo(modo) {
  parar();
  estado.modo = modo;
  document.querySelectorAll('.modo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === modo));
  if (modo === 'contar') recomecar(false);
  else { estado.descobrir = null; render(); }
}

// ---------- textos ----------
const sens = (id) => (id === NAO_SEI ? { nome: LIVRE.naoSei.nome, icone: 'naosei' } : porId(sensacoes, id));
const reg = (id) => (id === NAO_SEI ? { nome: LIVRE.naoSei.nome } : porId(regioes, id));
const niv = (n) => (n === NAO_SEI ? null : porId(niveis, n, 'nivel'));

function fraseItem(it) {
  const s = porId(sensacoes, it.sensacao);
  const r = it.regiao && it.regiao !== NAO_SEI ? porId(regioes, it.regiao) : null;
  let texto = (s ? s.frase : 'Eu sinto alguma coisa') + (r ? ` ${r.frase}` : '') + '.';
  if (!s) texto += ' Não sei o que é.';
  if (it.regiao === NAO_SEI) texto += ' Não sei onde.';
  const n = niv(it.nivel);
  return { texto, nivel: n ? n.nome : LIVRE.naoSei.fraseNivel, n };
}

function perguntaFalada() {
  return { oque: 'O que você sente?', onde: 'Onde você sente?', quanto: 'Quanto você sente?' }[estado.passo];
}

// ---------- ações do fluxo ----------
function escolher(campo, valor) {
  estado.atual[campo] = valor;
  const nome = campo === 'sensacao' ? sens(valor).nome : campo === 'regiao' ? reg(valor).nome : (niv(valor)?.nome || LIVRE.naoSei.nome);
  const audio = valor !== NAO_SEI ? (campo === 'sensacao' ? sens(valor).audio : campo === 'regiao' ? reg(valor).audio : niv(valor)?.audio) : null;
  falar({ texto: nome, audio });
  avisar(`${nome} escolhido`);
  render(false);
}

function irPara(passo) {
  parar();
  if (passo === 'resumo') {
    estado.itens.push({ ...estado.atual });
    estado.atual = novoItem();
  }
  estado.passo = passo;
  render();
  if (passo === 'resumo') falarResumo();
  else if (passo === 'pausa') falar([LIVRE.naoQuero.titulo, LIVRE.naoQuero.texto]);
  else falar(perguntaFalada());
}

function naoQuero() {
  estado.atual = novoItem();
  irPara('pausa');
}

function maisUma() {
  estado.atual = novoItem();
  estado.passo = 'oque';
  render();
  falar(perguntaFalada());
}

function trocarUltima() {
  estado.atual = estado.itens.pop() || novoItem();
  estado.passo = 'quanto';
  render();
  falar(perguntaFalada());
}

function recomecar(falarPergunta = true) {
  Object.assign(estado, { passo: 'oque', atual: novoItem(), itens: [] });
  boneco.centralizar();
  render();
  if (falarPergunta) falar(perguntaFalada());
}

function falarResumo() {
  falar(estado.itens.flatMap((it) => {
    const f = fraseItem(it);
    return [{ texto: f.texto }, { texto: f.n ? f.n.frase : f.nivel, audio: f.n?.audio }];
  }));
}

// cores do boneco no resumo: cada região na cor do seu nível
function coresDosItens(itens) {
  const cores = {};
  for (const it of itens) {
    if (!it.regiao || it.regiao === NAO_SEI) continue;
    cores[it.regiao] = niv(it.nivel)?.cor || null;
  }
  return cores;
}

// ---------- render ----------
const conteudo = $('#conteudo');
const progresso = $('#progresso');

function render(focar = true) {
  document.body.dataset.modo = estado.modo;
  document.body.dataset.passo = estado.modo === 'contar' ? estado.passo : 'descobrir';
  if (estado.modo === 'descobrir') renderDescobrir();
  else renderContar();
  boneco.interativo = estado.modo === 'contar' && estado.passo === 'onde';
  $('#dica').hidden = !boneco.interativo;
  if (focar) $('h1', conteudo)?.focus({ preventScroll: true });
}

function renderProgresso() {
  const visivel = estado.modo === 'contar' && estado.passo !== 'pausa';
  progresso.hidden = !visivel;
  if (!visivel) return;
  const atual = PASSOS.findIndex((p) => p.id === estado.passo);
  progresso.innerHTML = PASSOS.map((p, i) => {
    const feito = estado.passo === 'resumo' || i < atual;
    const agora = i === atual;
    return `<li class="${feito ? 'feito' : ''} ${agora ? 'agora' : ''}" ${agora ? 'aria-current="step"' : ''}>
      <span class="num">${feito ? '✓' : i + 1}</span><span>${p.rotulo}</span></li>`;
  }).join('');
}

function cabecalho(titulo, apoio) {
  return `<div class="pergunta">
    <h1 tabindex="-1">${titulo}</h1>
    <button class="icone-btn ouvir" data-ouvir aria-label="Ouvir de novo">${ICONES_UI.ouvir}</button>
  </div>${apoio ? `<p class="apoio">${apoio}</p>` : ''}`;
}

// "Não sei" e "Não quero responder" em todas as etapas
function opcoesLivresHtml(campo) {
  const marcado = estado.atual[campo] === NAO_SEI;
  return `<div class="livres" role="group" aria-label="Outras respostas">
    <button class="opcao livre" data-naosei="${campo}" aria-pressed="${marcado}"><span class="picto pequeno">${ICONES.naosei}</span><span>${LIVRE.naoSei.nome}</span></button>
    <button class="opcao livre" data-naoquero><span class="picto pequeno">${ICONES.naoquero}</span><span>${LIVRE.naoQuero.nome}</span></button>
  </div>`;
}

function rodape({ voltar, seguir, podeSeguir }) {
  return `<div class="rodape">
    ${voltar ? `<button class="botao" data-voltar="${voltar}">${ICONES_UI.voltar}<span>Voltar</span></button>` : '<span></span>'}
    ${seguir ? `<button class="botao primario" data-seguir="${seguir}" ${podeSeguir ? '' : 'disabled'}><span>Continuar</span>${ICONES_UI.seguir}</button>` : ''}
  </div>`;
}

function contexto() {
  const a = estado.atual;
  const partes = [];
  if (a.sensacao) partes.push(`<strong>${sens(a.sensacao).nome}</strong>`);
  if (a.regiao) partes.push(a.regiao === NAO_SEI ? 'não sei onde' : reg(a.regiao).frase);
  return partes.join(' ');
}

function cartaoItens(itens) {
  return itens.map((it) => {
    const f = fraseItem(it);
    const s = sens(it.sensacao);
    return `<li class="cartao-resumo" style="--cor-nivel:${f.n?.cor || '#E7E4F6'}">
      <span class="picto grande">${ICONES[s.icone]}</span>
      <div>
        <p class="frase">${f.texto}</p>
        <p class="resumo-nivel">${f.n ? bolinhas(f.n.nivel, 26) : ''}<strong>${f.nivel}</strong></p>
      </div>
    </li>`;
  }).join('');
}

function renderContar() {
  renderProgresso();
  const p = estado.passo;
  const a = estado.atual;
  let html = '';

  if (p === 'oque') {
    html += cabecalho('O que você sente?', estado.itens.length ? 'Conte mais uma sensação.' : 'Escolha uma sensação.');
    html += `<div class="opcoes opcoes-sensacoes" role="group" aria-label="Sensações">` +
      sensacoes.map((s) => `<button class="opcao sensacao" data-sensacao="${s.id}" aria-pressed="${a.sensacao === s.id}">
        <span class="picto">${ICONES[s.icone]}</span><span>${s.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('sensacao');
    html += rodape({ voltar: estado.itens.length ? 'resumo-anterior' : null, seguir: 'onde', podeSeguir: !!a.sensacao });
    boneco.mostrar({ cores: coresDosItens(estado.itens) });
  }

  if (p === 'onde') {
    html += cabecalho('Onde você sente?', `${contexto()} · Toque no boneco ou escolha abaixo.`);
    html += `<div class="opcoes opcoes-regioes" role="group" aria-label="Partes do corpo">` +
      regioes.map((r) => `<button class="opcao" data-regiao="${r.id}" aria-pressed="${a.regiao === r.id}">
        ${miniBoneco(r.id)}<span>${r.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('regiao');
    html += rodape({ voltar: 'oque', seguir: 'quanto', podeSeguir: !!a.regiao });
    boneco.mostrar({ regioes: a.regiao && a.regiao !== NAO_SEI ? [a.regiao] : [] });
  }

  if (p === 'quanto') {
    html += cabecalho('Quanto você sente?', contexto());
    html += `<div class="opcoes opcoes-escala" role="group" aria-label="Intensidade">` +
      niveis.map((n) => `<button class="opcao nivel nivel-${n.nivel}" data-nivel="${n.nivel}" aria-pressed="${a.nivel === n.nivel}" style="--cor-nivel:${n.cor}">
        <span class="barra" aria-hidden="true"><span></span></span>
        ${bolinhas(n.nivel, 22)}<span class="nivel-nome">${n.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('nivel');
    html += rodape({ voltar: 'onde', seguir: 'resumo', podeSeguir: !!a.nivel });
    const n = niv(a.nivel);
    boneco.mostrar({ regioes: a.regiao && a.regiao !== NAO_SEI ? [a.regiao] : [], cor: n?.cor });
  }

  if (p === 'resumo') {
    const cheio = estado.itens.length >= MAX_ITENS;
    html += `<div class="resumo">
      <p class="rotulo">Mostre para um adulto</p>
      <h1 class="sr-only" tabindex="-1">O que eu sinto</h1>
      <ul class="cartao" id="cartao">${cartaoItens(estado.itens)}</ul>
      <div class="acoes">
        <button class="botao primario" data-ouvir>${ICONES_UI.ouvir}<span>Ouvir de novo</span></button>
        ${cheio ? '' : `<button class="botao" data-mais><span>Contar mais uma sensação</span></button>`}
        <button class="botao" data-imprimir><span>Imprimir o cartão</span></button>
        <button class="botao" data-recomecar><span>Começar de novo</span></button>
      </div>
      <div class="links">
        <button class="link" data-trocar>${ICONES_UI.voltar}<span>Trocar a última resposta</span></button>
        ${estado.itens.filter((i) => i.sensacao !== NAO_SEI).slice(-1).map((i) =>
          `<button class="link" data-saber="${i.sensacao}"><span>Saber mais sobre ${sens(i.sensacao).nome.toLowerCase()}</span></button>`).join('')}
      </div>
    </div>`;
    boneco.mostrar({ cores: coresDosItens(estado.itens), pulso: true });
  }

  if (p === 'pausa') {
    html += `<div class="pausa">
      <span class="picto grande">${ICONES.naoquero}</span>
      <h1 tabindex="-1">${LIVRE.naoQuero.titulo}</h1>
      <p>${LIVRE.naoQuero.texto}</p>
      <div class="acoes">
        ${estado.itens.length ? '<button class="botao primario" data-ver-cartao><span>Ver o que eu já contei</span></button>' : ''}
        <button class="botao ${estado.itens.length ? '' : 'primario'}" data-recomecar><span>Começar de novo</span></button>
      </div>
    </div>`;
    boneco.mostrar({ cores: coresDosItens(estado.itens) });
  }

  conteudo.innerHTML = html;
}

function renderDescobrir() {
  renderProgresso();
  const atual = estado.descobrir ? porId(sensacoes, estado.descobrir) : null;
  let html = cabecalho('O que o corpo sente?', 'Escolha uma sensação para descobrir.');
  html += `<div class="opcoes opcoes-sensacoes" role="group" aria-label="Sensações">` +
    sensacoes.map((s) => `<button class="opcao sensacao" data-descobrir="${s.id}" aria-pressed="${estado.descobrir === s.id}">
      <span class="picto">${ICONES[s.icone]}</span><span>${s.nome}</span></button>`).join('') + `</div>`;
  const bloco = atual ? atual.descobrir : introducao;
  html += `<article class="cartao-descobrir">
    <h2>${bloco.titulo}</h2>
    <p>${bloco.texto}</p>
    <div class="acoes">
      <button class="botao primario" data-ouvir-descobrir>${ICONES_UI.ouvir}<span>Ouvir</span></button>
      ${atual ? `<button class="botao" data-contar="${atual.id}"><span>Contar que eu sinto ${atual.nome.toLowerCase()}</span></button>` : ''}
    </div>
    ${bloco.revisado ? '' : '<p class="selo">Texto em revisão científica</p>'}
  </article>`;
  boneco.mostrar({ regioes: atual ? atual.descobrir.regioes : [], pulso: true });
  conteudo.innerHTML = html;
}

// ---------- eventos do painel (delegação) ----------
conteudo.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.sensacao) escolher('sensacao', d.sensacao);
  else if (d.regiao) escolher('regiao', d.regiao);
  else if (d.nivel) escolher('nivel', Number(d.nivel));
  else if (d.naosei) escolher(d.naosei, NAO_SEI);
  else if (d.naoquero !== undefined) naoQuero();
  else if (d.seguir) irPara(d.seguir);
  else if (d.voltar === 'resumo-anterior' || d.verCartao !== undefined) { estado.atual = novoItem(); estado.passo = 'resumo'; render(); falarResumo(); }
  else if (d.voltar) irPara(d.voltar);
  else if (d.mais !== undefined) maisUma();
  else if (d.trocar !== undefined) trocarUltima();
  else if (d.imprimir !== undefined) window.print();
  else if (d.recomecar !== undefined) recomecar();
  else if (d.saber) { trocarModo('descobrir'); abrirDescobrir(d.saber); }
  else if (d.contar) {
    trocarModo('contar');
    estado.atual.sensacao = d.contar;
    estado.passo = 'onde';
    render();
    falar(perguntaFalada());
  } else if (d.descobrir) abrirDescobrir(d.descobrir);
  else if (d.ouvirDescobrir !== undefined) {
    const bloco = estado.descobrir ? porId(sensacoes, estado.descobrir).descobrir : introducao;
    falar([bloco.titulo, bloco.texto]);
  } else if (d.ouvir !== undefined) {
    if (estado.modo === 'contar' && estado.passo === 'resumo') falarResumo();
    else if (estado.modo === 'contar') falar(perguntaFalada());
    else falar('O que o corpo sente? Escolha uma sensação para descobrir.');
  }
});

function abrirDescobrir(id) {
  estado.descobrir = id;
  render(false);
  const s = porId(sensacoes, id);
  falar([s.descobrir.titulo, s.descobrir.texto]);
  $('.cartao-descobrir h2')?.scrollIntoView({ block: 'nearest', behavior: boneco.movimento ? 'smooth' : 'auto' });
}

function avisar(t) { $('#aviso').textContent = t; }

// ---------- início ----------
render(false);

// PWA: funciona offline depois do primeiro acesso
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(new URL('sw.js', document.baseURI)).catch(() => {});
}

// gancho para testes automáticos
window.__biosense = { boneco, estado, escolher, irPara, trocarModo, abrirDescobrir, maisUma, naoQuero, recomecar };
