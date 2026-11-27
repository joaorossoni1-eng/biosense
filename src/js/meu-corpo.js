// Módulo "Meu corpo está mudando — entendendo a menstruação" (parecer técnico complementar).
// Seis cenas curtas, com voz, ilustração e uma interação por cena. Nada é salvo.
// O conteúdo vem de public/conteudo/meu-corpo.json (editável pela Biomedicina).
import { ESQUEMA_UTERO, ICONES_CORPO } from './ilustracoes-corpo.js';

// ---------- lógica pura (testada em tests/meu-corpo.test.js) ----------
// Ordem fixa e "misturada" para a atividade de ordenar: previsível para a criança e para os testes.
export function embaralhar(lista) {
  const ordem = [3, 0, 5, 1, 4, 2];
  const idx = ordem.filter((i) => i < lista.length);
  for (let i = 0; i < lista.length; i++) if (!idx.includes(i)) idx.push(i);
  return idx.map((i) => lista[i]);
}

// Confere um toque na atividade de ordenar. feitos = passos já colocados (na ordem certa).
export function checarPasso(passos, feitos, escolhido, dicaErro) {
  const esperado = passos[feitos.length];
  if (escolhido === esperado) return { certo: true, feitos: [...feitos, escolhido], fim: feitos.length + 1 === passos.length };
  const anterior = feitos[feitos.length - 1];
  const dica = anterior ? `${dicaErro} “${anterior}”?` : 'Vamos tentar de outro jeito. Qual vem primeiro?';
  return { certo: false, feitos, fim: false, dica };
}

// Texto falado de uma cena: título, textos e a instrução da atividade.
export function falaDaCena(cena) {
  const i = cena.interacao || {};
  return [cena.titulo, ...cena.textos, i.instrucao || i.instrucaoArrastar].filter(Boolean);
}

// ---------- interface ----------
export function criarMeuCorpo({ el, dados, falar, parar, avisar, ICONES_UI, aoContar }) {
  const cenas = dados.cenas;
  const est = { i: -1, sub: {} }; // -1 = abertura, cenas.length = final

  function reiniciar() { est.i = -1; est.sub = {}; }
  function ir(i) {
    parar();
    est.i = Math.max(-1, Math.min(cenas.length, i));
    est.sub = {};
    render(true);
    const c = cenas[est.i];
    if (c) falar(falaDaCena(c));
    else if (est.i === -1) falar([dados.titulo, dados.subtitulo]);
    else falar([dados.final.titulo, dados.final.texto]);
  }

  const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const botaoOuvir = `<button class="icone-btn ouvir" data-mc="ouvir" aria-label="Ouvir">${ICONES_UI.ouvir}</button>`;
  const selo = (c) => (c.revisado ? '' : '<p class="selo">Texto em revisão científica</p>');

  function progresso() {
    return `<div class="mc-progresso" aria-label="Parte ${est.i + 1} de ${cenas.length}">
      <span>Parte ${est.i + 1} de ${cenas.length}</span>
      <ol>${cenas.map((c, k) => `<li class="${k < est.i ? 'feito' : ''} ${k === est.i ? 'agora' : ''}"><span class="sr-only">${esc(c.titulo)}</span></li>`).join('')}</ol>
    </div>`;
  }

  function rodape() {
    const voltar = `<button class="botao" data-mc="voltar">${ICONES_UI.voltar}<span>Voltar</span></button>`;
    const ultimo = est.i === cenas.length - 1;
    return `<div class="rodape">${voltar}<button class="botao primario" data-mc="seguir"><span>${ultimo ? 'Terminar' : 'Continuar'}</span>${ICONES_UI.seguir}</button></div>`;
  }

  // ----- cada tipo de interação -----
  const INTERACOES = {
    cartoes(it) {
      const ouvidos = est.sub.ouvidos || [];
      return `<p class="mc-instrucao">${esc(it.instrucao)}</p>
      <div class="mc-cartoes">${it.itens.map((c) => `<button class="mc-cartao" data-mc="fala" data-id="${c.id}" aria-pressed="${ouvidos.includes(c.id)}">
        <span class="picto">${ICONES_CORPO[c.id] || ''}</span><span class="nome">${esc(c.nome)}</span>
        ${ouvidos.includes(c.id) ? `<span class="fala">${esc(c.fala)}</span>` : ''}</button>`).join('')}</div>`;
    },
    passos(it) {
      const p = est.sub.passo || 0;
      const atual = it.passos[p];
      const destaque = atual.destaque;
      const parte = it.partes.find((x) => x.id === destaque);
      return `<figure class="mc-esquema" data-destaque="${destaque}">${ESQUEMA_UTERO}
        <figcaption>${parte ? `<b>${esc(parte.nome)}:</b> ${esc(parte.fala)}` : ''}</figcaption></figure>
      <div class="mc-partes" role="group" aria-label="Partes do corpo">${it.partes.map((x) => `<button class="botao pequeno-btn" data-mc="parte" data-id="${x.id}" aria-pressed="${x.id === destaque}">${esc(x.nome)}</button>`).join('')}</div>
      <div class="mc-passo" aria-live="polite"><span class="num">${p + 1}/${it.passos.length}</span><p>${esc(atual.texto)}</p></div>
      <div class="mc-linha">
        <button class="botao" data-mc="passo-ant" ${p === 0 ? 'disabled' : ''}>${ICONES_UI.voltar}<span>Anterior</span></button>
        <button class="botao primario" data-mc="passo-prox" ${p === it.passos.length - 1 ? 'disabled' : ''}><span>Próximo</span>${ICONES_UI.seguir}</button>
      </div>`;
    },
    bolsinha(it) {
      const dentro = est.sub.dentro || [];
      const resp = est.sub.resposta;
      return `<p class="mc-instrucao">${esc(it.instrucao)}</p>
      <div class="mc-bolsinha">
        <div class="mc-itens">${it.itens.map((x) => `<button class="mc-item" data-mc="bolsa" data-id="${x.id}" aria-pressed="${dentro.includes(x.id)}">
          <span class="picto">${ICONES_CORPO[x.id] || ''}</span><span>${esc(x.nome)}</span></button>`).join('')}</div>
        <div class="mc-bolsa" aria-label="Bolsinha">
          <p class="rotulo">Na bolsinha</p>
          ${dentro.length ? `<ul>${dentro.map((id) => `<li>${esc(it.itens.find((x) => x.id === id).nome)}</li>`).join('')}</ul>` : '<p class="vazio">Ainda vazia</p>'}
        </div>
      </div>
      <p class="mc-resposta ${resp?.ok === false ? 'tentar' : ''}" aria-live="polite">${resp ? esc(resp.texto) : ''}</p>
      <details class="mc-produtos"><summary>${esc(it.produtos.titulo)}</summary>
        <p>${esc(it.produtos.texto)}</p><ul>${it.produtos.itens.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`;
    },
    troca(it) {
      const colocado = est.sub.colocado;
      const feitos = est.sub.feitos || [];
      const fim = feitos.length === it.passos.length;
      const restantes = embaralhar(it.passos).filter((x) => !feitos.includes(x));
      return `<p class="mc-instrucao">${esc(it.instrucaoArrastar)}</p>
      <div class="mc-arrastar">
        ${colocado ? '' : `<button class="mc-absorvente" data-mc="colocar" aria-label="Absorvente. Arraste até a calcinha, ou toque para colocar.">${ICONES_CORPO.absorvente}</button>`}
        <div class="mc-calcinha ${colocado ? 'com' : ''}" data-alvo>${ICONES_CORPO.calcinha}${colocado ? `<span class="mc-dentro">${ICONES_CORPO.absorvente}</span>` : ''}</div>
      </div>
      <p class="mc-resposta" aria-live="polite">${colocado ? 'Isso! O absorvente fica na parte do meio da calcinha.' : ''}</p>
      ${colocado ? `<p class="mc-instrucao">${esc(it.instrucaoOrdem)}</p>
      <ol class="mc-ordem">${feitos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      ${fim ? '<p class="mc-resposta">Muito bem. Você montou todos os passos.</p>' : `<div class="mc-opcoes-ordem">${restantes.map((x) => `<button class="botao" data-mc="ordem" data-valor="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <p class="mc-resposta tentar" aria-live="polite">${est.sub.dica ? esc(est.sub.dica) : ''}</p>`}` : ''}`;
    },
    grupos(it) {
      const aberto = est.sub.aberto;
      return `<p class="mc-instrucao">${esc(it.instrucao)}</p>
      ${it.grupos.map((g, gi) => `<section class="mc-grupo"><h2>${esc(g.titulo)}</h2><div class="mc-cartoes">${g.itens.map((x, xi) => {
        const id = `${gi}-${xi}`;
        return `<button class="mc-cartao" data-mc="sentir" data-id="${id}" aria-pressed="${aberto === id}"><span class="nome">${esc(x.nome)}</span>${aberto === id ? `<span class="fala">${esc(x.fala)}</span>` : ''}</button>`;
      }).join('')}</div></section>`).join('')}
      <section class="mc-grupo ajuda"><h2>${esc(it.ajuda.titulo)}</h2><ul>${it.ajuda.itens.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
      <button class="botao" data-mc="contar">${esc(it.contar.rotulo)}</button>`;
    },
    seguranca(it) {
      const quem = est.sub.quem;
      return `<ul class="mc-frases">${it.frases.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h2 class="mc-sub">${esc(it.pergunta)}</h2>
      <div class="mc-pessoas">${it.pessoas.map((p, k) => `<button class="mc-item" data-mc="quem" data-id="${k}" aria-pressed="${quem === k}"><span class="picto">${ICONES_CORPO.pessoa}</span><span>${esc(p.nome)}</span></button>`).join('')}</div>
      <p class="mc-resposta" aria-live="polite">${quem !== undefined ? esc(it.resposta) : ''}</p>
      <div class="mc-alerta" role="note"><span class="picto">${ICONES_CORPO.alerta}</span><p>${esc(it.alerta)}</p></div>`;
    }
  };

  function render(focar = false) {
    let html;
    if (est.i === -1) {
      html = `<div class="mc mc-abertura">
        <div class="pergunta"><h1 tabindex="-1">${esc(dados.titulo)}</h1>${botaoOuvir}</div>
        <p class="apoio">${esc(dados.subtitulo)}</p>
        <figure class="mc-esquema">${ESQUEMA_UTERO}</figure>
        <p>São ${cenas.length} partes curtas. Você pode ouvir, voltar e rever quando quiser. Nada do que você tocar aqui fica salvo.</p>
        <div class="acoes"><button class="botao primario" data-mc="comecar"><span>Começar</span>${ICONES_UI.seguir}</button></div>
      </div>`;
    } else if (est.i >= cenas.length) {
      html = `<div class="mc mc-final pausa">
        <h1 tabindex="-1">${esc(dados.final.titulo)}</h1><p>${esc(dados.final.texto)}</p>
        <div class="acoes"><button class="botao primario" data-mc="rever">Rever desde o começo</button>
        <button class="botao" data-mc="voltar">${ICONES_UI.voltar}<span>Voltar para a última parte</span></button></div>
      </div>`;
    } else {
      const c = cenas[est.i];
      html = `<div class="mc" data-cena="${c.id}">${progresso()}
        <div class="pergunta"><h1 tabindex="-1">${esc(c.titulo)}</h1>${botaoOuvir}</div>
        ${c.textos.map((t) => `<p class="mc-texto">${esc(t)}</p>`).join('')}
        ${INTERACOES[c.interacao.tipo](c.interacao)}
        ${selo(c)}
        ${rodape()}
      </div>`;
    }
    el.innerHTML = html;
    if (focar) el.querySelector('h1')?.focus({ preventScroll: true });
    if (est.i >= 0 && cenas[est.i]?.interacao.tipo === 'troca') ligarArrastar();
  }

  // ----- arrastar o absorvente até a calcinha (toque, mouse ou caneta) -----
  function ligarArrastar() {
    const peca = el.querySelector('.mc-absorvente');
    const alvo = el.querySelector('[data-alvo]');
    if (!peca || !alvo) return;
    let x0 = 0, y0 = 0, arrastando = false;
    peca.addEventListener('pointerdown', (e) => {
      arrastando = true; x0 = e.clientX; y0 = e.clientY;
      peca.setPointerCapture(e.pointerId); peca.classList.add('arrastando');
    });
    peca.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      peca.style.transform = `translate(${e.clientX - x0}px, ${e.clientY - y0}px)`;
      const r = alvo.getBoundingClientRect();
      alvo.classList.toggle('sobre', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom);
    });
    const soltar = (e) => {
      if (!arrastando) return;
      arrastando = false;
      const moveu = Math.hypot(e.clientX - x0, e.clientY - y0) > 8;
      const r = alvo.getBoundingClientRect();
      const dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      peca.style.transform = ''; peca.classList.remove('arrastando'); alvo.classList.remove('sobre');
      if (moveu) {
        peca.dataset.arrastou = '1'; // evita que o "click" depois do arrasto conte como toque
        if (dentro) colocar();
        else { falar('Quase. Leve o absorvente até a calcinha.'); avisar('Leve o absorvente até a calcinha.'); }
      }
    };
    peca.addEventListener('pointerup', soltar);
    peca.addEventListener('pointercancel', soltar);
  }
  function colocar() {
    est.sub.colocado = true; render();
    const it = cenas[est.i].interacao;
    falar(['Isso! O absorvente fica na parte do meio da calcinha.', it.instrucaoOrdem]);
    el.querySelector('.mc-opcoes-ordem button')?.focus({ preventScroll: true });
  }

  // ----- cliques (delegação) -----
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mc]');
    if (!b || !el.contains(b) || !el.querySelector('.mc')) return;
    const acao = b.dataset.mc;
    const c = cenas[est.i];
    const it = c?.interacao;
    if (acao === 'ouvir') {
      if (c) falar(falaDaCena(c)); else if (est.i === -1) falar([dados.titulo, dados.subtitulo]); else falar([dados.final.titulo, dados.final.texto]);
    } else if (acao === 'comecar' || acao === 'rever') ir(0);
    else if (acao === 'seguir') ir(est.i + 1);
    else if (acao === 'voltar') ir(est.i - 1);
    else if (acao === 'fala') {
      const x = it.itens.find((y) => y.id === b.dataset.id);
      est.sub.ouvidos = [...new Set([...(est.sub.ouvidos || []), x.id])];
      render(); falar(x.fala); el.querySelector(`[data-mc="fala"][data-id="${x.id}"]`)?.focus({ preventScroll: true });
    } else if (acao === 'parte') {
      const k = it.passos.findIndex((p) => p.destaque === b.dataset.id);
      const parte = it.partes.find((p) => p.id === b.dataset.id);
      if (k >= 0) est.sub.passo = k;
      else est.sub.destaqueLivre = parte.id;
      render(); falar(parte.fala);
      if (k < 0) marcarParte(parte);
      el.querySelector(`[data-mc="parte"][data-id="${parte.id}"]`)?.focus({ preventScroll: true });
    } else if (acao === 'passo-prox' || acao === 'passo-ant') {
      est.sub.passo = Math.max(0, Math.min(it.passos.length - 1, (est.sub.passo || 0) + (acao === 'passo-prox' ? 1 : -1)));
      render(); falar(it.passos[est.sub.passo].texto);
      el.querySelector(`[data-mc="${acao}"]:not([disabled])`)?.focus({ preventScroll: true }) || el.querySelector('[data-mc^="passo"]:not([disabled])')?.focus({ preventScroll: true });
    } else if (acao === 'bolsa') {
      const x = it.itens.find((y) => y.id === b.dataset.id);
      const dentro = est.sub.dentro || [];
      if (dentro.includes(x.id)) { est.sub.dentro = dentro.filter((y) => y !== x.id); est.sub.resposta = { texto: `${x.nome} saiu da bolsinha.` }; }
      else if (x.vai === false) est.sub.resposta = { texto: x.resposta, ok: false };
      else { est.sub.dentro = [...dentro, x.id]; est.sub.resposta = { texto: x.resposta, ok: true }; }
      const faltam = it.itens.filter((y) => y.vai === true && !(est.sub.dentro || []).includes(y.id));
      if (est.sub.resposta.ok && !faltam.length) est.sub.resposta.texto += ' Sua bolsinha está pronta.';
      render(); falar(est.sub.resposta.texto); el.querySelector(`[data-mc="bolsa"][data-id="${x.id}"]`)?.focus({ preventScroll: true });
    } else if (acao === 'colocar') {
      if (b.dataset.arrastou) { delete b.dataset.arrastou; return; }
      colocar();
    } else if (acao === 'ordem') {
      const r = checarPasso(it.passos, est.sub.feitos || [], b.dataset.valor, it.dicaErro);
      est.sub.feitos = r.feitos; est.sub.dica = r.certo ? '' : r.dica;
      render();
      if (r.fim) falar(['Muito bem. Você montou todos os passos.', ...it.passos]);
      else if (r.certo) { falar(b.dataset.valor); el.querySelector('.mc-opcoes-ordem button')?.focus({ preventScroll: true }); }
      else { falar(r.dica); el.querySelector(`[data-mc="ordem"][data-valor="${CSS.escape(b.dataset.valor)}"]`)?.focus({ preventScroll: true }); }
    } else if (acao === 'sentir') {
      const [gi, xi] = b.dataset.id.split('-').map(Number);
      est.sub.aberto = b.dataset.id; render(); falar(it.grupos[gi].itens[xi].fala);
      el.querySelector(`[data-mc="sentir"][data-id="${b.dataset.id}"]`)?.focus({ preventScroll: true });
    } else if (acao === 'contar') {
      aoContar({ sensacao: it.contar.sensacao, regiao: it.contar.regiao });
    } else if (acao === 'quem') {
      est.sub.quem = Number(b.dataset.id); render();
      falar([it.pessoas[est.sub.quem].nome, it.resposta]);
      el.querySelector(`[data-mc="quem"][data-id="${b.dataset.id}"]`)?.focus({ preventScroll: true });
    }
  });

  // Uma parte que não está em nenhum passo (ex.: ovários) é destacada sem mudar o passo.
  function marcarParte(parte) {
    const fig = el.querySelector('.mc-esquema');
    if (!fig) return;
    fig.dataset.destaque = parte.id;
    fig.querySelector('figcaption').innerHTML = `<b>${esc(parte.nome)}:</b> ${esc(parte.fala)}`;
    el.querySelectorAll('[data-mc="parte"]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.id === parte.id));
  }

  return { reiniciar, render: () => render(false), ir, estado: est };
}
