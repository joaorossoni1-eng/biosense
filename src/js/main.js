import '../css/estilo.css';
import { Boneco, PELES } from './boneco.js';
import { ICONES, ICONES_UI, bolinhas, miniBoneco } from './icones.js';
import { falar, parar, ligarSom, somLigado, diagnosticoVoz } from './voz.js';
import { criarFrases, NAO_SEI, MAX_ITENS, novoItem, sequencia, proximo, anterior } from './frases.js';
import { criarMeuCorpo } from './meu-corpo.js';

const $ = (s, el = document) => el.querySelector(s);

// ---------- conteúdo (JSON editável pela equipe de Biomedicina) ----------
async function carregar(nome) {
  const r = await fetch(new URL(`conteudo/${nome}.json`, document.baseURI));
  return r.json();
}
const [conteudoSens, { regioes }, { niveis }, conteudoCorpo] = await Promise.all([
  carregar('sensacoes'), carregar('regioes'), carregar('escala'), carregar('meu-corpo')
]);
const { sensacoes, introducao, opcoesLivres } = conteudoSens;
const LIVRE = opcoesLivres;
const { porId, sens, reg, niv, fraseItem, coresDosItens } = criarFrases({ sensacoes, regioes, niveis, opcoesLivres });

// ---------- preferências do aparelho (definidas pelo adulto) ----------
let ajustesSalvos = null;
try { ajustesSalvos = JSON.parse(localStorage.getItem('biosense-ajustes') || 'null'); } catch {}

// ---------- estado ----------
// As respostas da criança não são salvas: somem ao fechar a página.
const estado = {
  modo: 'contar', atual: novoItem(), itens: [], descobrir: null,
  ordem: ajustesSalvos?.ordem === 'onde' ? 'onde' : 'oque',          // ordem das perguntas (adulto escolhe)
  nivel: ajustesSalvos?.nivel || 'iniciante',                        // nível do modo Descobrir
  corpo: !!ajustesSalvos?.corpo,                                     // módulo "Meu corpo está mudando" ativado
  exemplo: false
};
estado.passo = sequencia(estado.ordem)[0];
const ROTULOS = { oque: 'O que sinto?', onde: 'Onde?', quanto: 'Quanto?' };
const NIVEIS_DESCOBRIR = [
  { id: 'iniciante', nome: 'Iniciante' },
  { id: 'intermediario', nome: 'Intermediário' },
  { id: 'aprofundamento', nome: 'Aprofundamento' }
];

// ---------- cena 3D ----------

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
// opções do adulto (diálogo "Para adultos")
function pintarOpcoesAdulto() {
  document.querySelectorAll('input[name="ordem"]').forEach((r) => { r.checked = r.value === estado.ordem; });
  $('#opt-corpo').checked = estado.corpo;
  $('#modo-corpo').hidden = !estado.corpo;
}
document.querySelectorAll('input[name="ordem"]').forEach((r) => {
  r.onchange = () => { estado.ordem = r.value; salvarAjustes(); if (estado.modo === 'contar') recomecar(false); };
});
$('#opt-corpo').onchange = (e) => {
  estado.corpo = e.target.checked; salvarAjustes(); pintarOpcoesAdulto();
  if (!estado.corpo && estado.modo === 'corpo') trocarModo('contar');
};
$('#girar-esq').innerHTML = ICONES_UI.esquerda;
$('#girar-dir').innerHTML = ICONES_UI.direita;
$('#girar-esq').onclick = () => boneco.girar(-Math.PI / 2);
$('#girar-dir').onclick = () => boneco.girar(Math.PI / 2);

// preferências do aparelho (som, movimento, boneco) — nenhum dado da criança
function salvarAjustes() {
  try {
    localStorage.setItem('biosense-ajustes', JSON.stringify({
      som: somLigado(), mov: boneco.movimento, tipo: boneco.tipo, pele: boneco.pele,
      ordem: estado.ordem, nivel: estado.nivel, corpo: estado.corpo
    }));
  } catch {}
}
if (ajustesSalvos) { ligarSom(ajustesSalvos.som); boneco.movimento = ajustesSalvos.mov; }
pintarAjustes();
pintarOpcoesAdulto();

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
  pararExemplo();
  parar();
  estado.modo = modo;
  document.querySelectorAll('.modo').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === modo));
  if (modo === 'contar') recomecar(false);
  else if (modo === 'corpo') { meuCorpo.reiniciar(); render(); falar([conteudoCorpo.titulo, conteudoCorpo.subtitulo]); }
  else { estado.descobrir = null; render(); }
}

// ---------- textos ----------
// sens, reg, niv, fraseItem e coresDosItens vêm de frases.js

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
  if (!passo) return;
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

// "Preciso de ajuda": vira uma linha do cartão, para a criança mostrar a um adulto
function precisoDeAjuda() {
  parar();
  if (!estado.itens.some((i) => i.ajuda)) estado.itens.push({ ajuda: true });
  estado.atual = novoItem();
  estado.passo = 'resumo';
  render();
  falar([LIVRE.ajuda.frase, LIVRE.ajuda.texto]);
}

const primeiroPasso = () => sequencia(estado.ordem)[0];

function naoQuero() {
  estado.atual = novoItem();
  irPara('pausa');
}

function maisUma() {
  estado.atual = novoItem();
  estado.passo = primeiroPasso();
  render();
  falar(perguntaFalada());
}

function trocarUltima() {
  const ultima = estado.itens.pop();
  estado.atual = ultima && !ultima.ajuda ? ultima : novoItem();
  estado.passo = ultima && !ultima.ajuda ? 'quanto' : primeiroPasso();
  render();
  falar(perguntaFalada());
}

function recomecar(falarPergunta = true) {
  Object.assign(estado, { passo: primeiroPasso(), atual: novoItem(), itens: [] });
  boneco.centralizar();
  render();
  if (falarPergunta) falar(perguntaFalada());
}

function falarResumo() {
  falar(estado.itens.flatMap((it) => {
    const f = fraseItem(it);
    if (f.ajuda) return [{ texto: f.texto }];
    return [{ texto: f.texto }, { texto: f.n ? f.n.frase : f.nivel, audio: f.n?.audio }];
  }));
}

// ---------- render ----------
const conteudo = $('#conteudo');
const progresso = $('#progresso');

function render(focar = true) {
  document.body.dataset.modo = estado.modo;
  document.body.dataset.passo = estado.modo === 'contar' ? estado.passo : estado.modo;
  if (estado.modo === 'descobrir') renderDescobrir();
  else if (estado.modo === 'corpo') { renderProgresso(); meuCorpo.render(); }
  else renderContar();
  boneco.interativo = estado.modo === 'contar' && estado.passo === 'onde';
  $('#dica').hidden = !boneco.interativo;
  if (focar) $('h1', conteudo)?.focus({ preventScroll: true });
}

function renderProgresso() {
  const visivel = estado.modo === 'contar' && estado.passo !== 'pausa';
  progresso.hidden = !visivel;
  if (!visivel) return;
  const PASSOS = sequencia(estado.ordem).map((id) => ({ id, rotulo: ROTULOS[id] }));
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

// "Não sei" (ou "Não consigo localizar"), "Não quero responder" e "Preciso de ajuda" em todas as etapas
function opcoesLivresHtml(campo) {
  const marcado = estado.atual[campo] === NAO_SEI;
  const rotulo = campo === 'regiao' ? LIVRE.naoConsigoLocalizar.nome : LIVRE.naoSei.nome;
  return `<div class="livres" role="group" aria-label="Outras respostas">
    <button class="opcao livre" data-naosei="${campo}" aria-pressed="${marcado}"><span class="picto pequeno">${ICONES.naosei}</span><span>${rotulo}</span></button>
    <button class="opcao livre" data-naoquero><span class="picto pequeno">${ICONES.naoquero}</span><span>${LIVRE.naoQuero.nome}</span></button>
    <button class="opcao livre ajuda" data-ajuda><span class="picto pequeno">${ICONES.ajuda}</span><span>${LIVRE.ajuda.nome}</span></button>
  </div>`;
}

// Voltar/Continuar de acordo com a ordem escolhida
function navegacao(passo, podeSeguir) {
  const volta = anterior(estado.ordem, passo) || (estado.itens.length ? 'resumo-anterior' : null);
  return rodape({ voltar: volta, seguir: proximo(estado.ordem, passo), podeSeguir });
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
  if (a.regiao) partes.push(a.regiao === NAO_SEI ? 'não consigo localizar' : (a.sensacao ? reg(a.regiao).frase : `<strong>${reg(a.regiao).nome}</strong>`));
  return partes.join(' ');
}

function cartaoItens(itens) {
  return itens.map((it) => {
    const f = fraseItem(it);
    if (f.ajuda) {
      return `<li class="cartao-resumo ajuda" style="--cor-nivel:#6C5FB5">
        <span class="picto grande">${ICONES.ajuda}</span>
        <div><p class="frase">${f.texto}</p><p class="resumo-nivel">${LIVRE.ajuda.texto}</p></div>
      </li>`;
    }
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
    html += cabecalho('O que você sente?', estado.itens.length ? 'Conte mais uma sensação.' : (contexto() || 'Escolha uma sensação.'));
    if (podeVerExemplo()) html += botaoExemplo();
    html += `<div class="opcoes opcoes-sensacoes" role="group" aria-label="Sensações">` +
      sensacoes.map((s) => `<button class="opcao sensacao" data-sensacao="${s.id}" aria-pressed="${a.sensacao === s.id}">
        <span class="picto">${ICONES[s.icone]}</span><span>${s.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('sensacao');
    html += navegacao('oque', !!a.sensacao);
    boneco.mostrar(a.regiao && a.regiao !== NAO_SEI ? { regioes: [a.regiao] } : { cores: coresDosItens(estado.itens) });
  }

  if (p === 'onde') {
    html += cabecalho('Onde você sente?', `${contexto() ? contexto() + ' · ' : ''}Toque no boneco ou escolha abaixo.`);
    if (podeVerExemplo()) html += botaoExemplo();
    html += `<div class="opcoes opcoes-regioes" role="group" aria-label="Partes do corpo">` +
      regioes.map((r) => `<button class="opcao" data-regiao="${r.id}" aria-pressed="${a.regiao === r.id}">
        ${miniBoneco(r.id)}<span>${r.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('regiao');
    html += navegacao('onde', !!a.regiao);
    boneco.mostrar({ regioes: a.regiao && a.regiao !== NAO_SEI ? [a.regiao] : [] });
  }

  if (p === 'quanto') {
    html += cabecalho('Quanto você sente?', contexto());
    html += `<div class="opcoes opcoes-escala" role="group" aria-label="Intensidade">` +
      niveis.map((n) => `<button class="opcao nivel nivel-${n.nivel}" data-nivel="${n.nivel}" aria-pressed="${a.nivel === n.nivel}" style="--cor-nivel:${n.cor}">
        <span class="barra" aria-hidden="true"><span></span></span>
        ${bolinhas(n.nivel, 22)}<span class="nivel-nome">${n.nome}</span></button>`).join('') + `</div>`;
    html += opcoesLivresHtml('nivel');
    html += navegacao('quanto', !!a.nivel);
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
        ${estado.itens.filter((i) => i.sensacao && i.sensacao !== NAO_SEI).slice(-1).map((i) =>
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
  html += `<div class="niveis" role="group" aria-label="Nível de detalhe">` +
    NIVEIS_DESCOBRIR.map((n) => `<button class="nivel-desc" data-nivel-desc="${n.id}" aria-pressed="${estado.nivel === n.id}">${n.nome}</button>`).join('') + `</div>`;
  html += `<article class="cartao-descobrir">
    <h2>${bloco.titulo}</h2>
    <p>${textoNivel(bloco)}</p>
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
  else if (d.ajuda !== undefined) precisoDeAjuda();
  else if (d.exemplo !== undefined) verExemplo();
  else if (d.nivelDesc) {
    estado.nivel = d.nivelDesc; salvarAjustes(); render(false);
    const bloco = estado.descobrir ? porId(sensacoes, estado.descobrir).descobrir : introducao;
    falar([bloco.titulo, textoNivel(bloco)]);
  }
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
    estado.passo = 'onde'; // a sensação já vem escolhida; nas duas ordens o próximo a responder é "Onde?"
    render();
    falar(perguntaFalada());
  } else if (d.descobrir) abrirDescobrir(d.descobrir);
  else if (d.ouvirDescobrir !== undefined) {
    const bloco = estado.descobrir ? porId(sensacoes, estado.descobrir).descobrir : introducao;
    falar([bloco.titulo, textoNivel(bloco)]);
  } else if (d.ouvir !== undefined) {
    if (estado.modo === 'contar' && estado.passo === 'resumo') falarResumo();
    else if (estado.modo === 'contar') falar(perguntaFalada());
    else falar('O que o corpo sente? Escolha uma sensação para descobrir.');
  }
});

function textoNivel(bloco) {
  return estado.nivel !== 'iniciante' && bloco.niveis?.[estado.nivel] ? bloco.niveis[estado.nivel] : bloco.texto;
}

function abrirDescobrir(id) {
  estado.descobrir = id;
  render(false);
  const s = porId(sensacoes, id);
  falar([s.descobrir.titulo, textoNivel(s.descobrir)]);
  $('.cartao-descobrir h2')?.scrollIntoView({ block: 'nearest', behavior: boneco.movimento ? 'smooth' : 'auto' });
}

function avisar(t) { $('#aviso').textContent = t; }

// ---------- exemplo demonstrado antes de começar (parecer técnico) ----------
const faixaExemplo = $('#faixa-exemplo');
const podeVerExemplo = () => !estado.exemplo && !estado.itens.length && !estado.atual.sensacao && !estado.atual.regiao && estado.passo === primeiroPasso();
const botaoExemplo = () => `<button class="botao exemplo" data-exemplo>${ICONES_UI.play}<span>Ver um exemplo</span></button>`;
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

async function verExemplo() {
  estado.exemplo = true;
  faixaExemplo.hidden = false;
  document.body.classList.add('em-exemplo');
  const passos = { oque: ['sensacao', 'dor'], onde: ['regiao', 'regiao_barriga'], quanto: ['nivel', 2] };
  await falar('Veja um exemplo. Eu vou mostrar como contar.');
  for (const id of sequencia(estado.ordem)) {
    if (!estado.exemplo) return;
    estado.passo = id; render(false);
    await falar(perguntaFalada()); if (!estado.exemplo) return;
    await pausa(500); if (!estado.exemplo) return;
    const [campo, valor] = passos[id];
    escolher(campo, valor);
    await pausa(1600);
  }
  if (!estado.exemplo) return;
  irPara('resumo');
  await pausa(4200);
  if (!estado.exemplo) return;
  pararExemplo();
  recomecar(false);
  falar(['Agora é a sua vez.', perguntaFalada()]);
}
function pararExemplo() {
  if (!estado.exemplo) return;
  estado.exemplo = false;
  faixaExemplo.hidden = true;
  document.body.classList.remove('em-exemplo');
}
$('#parar-exemplo').onclick = () => { pararExemplo(); parar(); recomecar(); };

// ---------- módulo "Meu corpo está mudando" ----------
const meuCorpo = criarMeuCorpo({
  el: conteudo, dados: conteudoCorpo, falar, parar, avisar, ICONES_UI,
  aoContar: ({ sensacao, regiao }) => {
    trocarModo('contar');
    Object.assign(estado.atual, { sensacao, regiao });
    estado.passo = 'quanto';
    render(); falar(perguntaFalada());
  }
});

// ---------- início ----------
render(false);

// PWA: funciona offline depois do primeiro acesso
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(new URL('sw.js', document.baseURI)).catch(() => {});
}

// gancho para testes automáticos
window.__biosense = { boneco, estado, escolher, irPara, trocarModo, abrirDescobrir, maisUma, naoQuero, recomecar, precisoDeAjuda, verExemplo, pararExemplo, meuCorpo };
