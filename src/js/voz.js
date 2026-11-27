// Áudio do BioSense.
// Prioridade: arquivo gravado pela equipe (campo "audio" no JSON) → voz do aparelho (pt-BR).
// Nada é gravado nem enviado: a voz só toca no aparelho.
//
// Cuidados com a Web Speech API (principalmente no Chrome):
// - falar logo depois de cancel() pode ser descartado → esperamos um instante;
// - o Chrome pode "perder" a fala se o objeto for coletado da memória → guardamos referência;
// - às vezes a fala fica pausada → chamamos resume();
// - onend pode nunca chegar → há um tempo-limite de segurança;
// - cada nova fala invalida a anterior (geração), para não sobrepor frases.

const temVoz = typeof window !== 'undefined' && 'speechSynthesis' in window;
let ligado = true;
let vozPt = null;
let tocando = null;
let geracao = 0;
const vivas = new Set(); // referências das falas em andamento

let evitarOnline = false; // vira true se uma voz online falhar (comum no Edge)

// Preferência: voz pt-BR instalada no aparelho (funciona offline e é a mais estável,
// ex.: "Microsoft Maria" no Windows) → voz Google pt-BR (Chrome) → qualquer pt-BR → qualquer pt.
function escolherVoz() {
  if (!temVoz) return;
  const vozes = speechSynthesis.getVoices();
  const br = vozes.filter((v) => /^pt[-_]?BR$/i.test(v.lang));
  const pt = vozes.filter((v) => /^pt/i.test(v.lang));
  const online = (v) => !v.localService || /online|natural/i.test(v.name);
  vozPt = br.find((v) => !online(v))
    || (!evitarOnline && br.find((v) => /google/i.test(v.name)))
    || (!evitarOnline && br[0])
    || pt.find((v) => !online(v))
    || (!evitarOnline && pt[0])
    || null;
}
if (temVoz) {
  escolherVoz();
  speechSynthesis.addEventListener?.('voiceschanged', escolherVoz);
}

export function somLigado() { return ligado; }
export function ligarSom(v) { ligado = v; if (!v) parar(); }

export function parar() {
  geracao++;
  if (temVoz) speechSynthesis.cancel();
  if (tocando) { tocando.pause(); tocando = null; }
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// partes: lista de { texto, audio } tocadas em sequência
export async function falar(partes) {
  if (!ligado) return;
  parar();
  const minha = geracao;
  const lista = (Array.isArray(partes) ? partes : [partes])
    .map((p) => (typeof p === 'string' ? { texto: p } : p))
    .filter((p) => p && (p.texto || p.audio));
  await esperar(80); // dá tempo do cancel() terminar antes de falar de novo
  for (const p of lista) {
    if (!ligado || minha !== geracao) return;
    if (p.audio) {
      const ok = await tocarArquivo(p.audio, minha);
      if (ok) continue;
    }
    if (minha !== geracao) return;
    await falarTexto(p.texto, minha);
  }
}

function tocarArquivo(src, minha) {
  return new Promise((resolve) => {
    const a = new Audio(new URL(src, document.baseURI).href);
    tocando = a;
    a.onended = () => resolve(true);
    a.onerror = () => resolve(false);
    a.play().catch(() => resolve(false));
    const checar = setInterval(() => { if (minha !== geracao) { clearInterval(checar); a.pause(); resolve(true); } }, 200);
    a.addEventListener('ended', () => clearInterval(checar));
  });
}

function falarTexto(texto, minha) {
  return new Promise((resolve) => {
    if (!temVoz || !texto) return resolve();
    if (!vozPt) escolherVoz();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = vozPt?.lang || 'pt-BR';
    if (vozPt) u.voice = vozPt;
    u.rate = 0.9;   // um pouco mais devagar que o normal
    u.pitch = 1.05;
    u.volume = 1;
    vivas.add(u);
    let fim = false;
    const terminar = () => {
      if (fim) return;
      fim = true;
      vivas.delete(u);
      clearTimeout(limite);
      clearInterval(vigia);
      resolve();
    };
    u.onend = terminar;
    u.onerror = (e) => {
      // voz online falhou (Edge): troca para a voz local e tenta de novo, uma vez
      const falhaReal = e && !/interrupted|canceled/i.test(e.error || '');
      if (falhaReal && !evitarOnline && minha === geracao) {
        evitarOnline = true;
        escolherVoz();
        fim = true; vivas.delete(u); clearTimeout(limite); clearInterval(vigia);
        falarTexto(texto, minha).then(resolve);
        return;
      }
      terminar();
    };
    // segurança: ~90 ms por caractere + 3 s, caso onend nunca chegue
    const limite = setTimeout(terminar, texto.length * 90 + 3000);
    // se outra fala começou, encerra esta espera
    const vigia = setInterval(() => { if (minha !== geracao) terminar(); }, 200);
    if (speechSynthesis.paused) speechSynthesis.resume();
    speechSynthesis.speak(u);
  });
}

// Para a tela "Para adultos": diz se há voz em português neste aparelho.
export function diagnosticoVoz() {
  if (!temVoz) return { ok: false, texto: 'Este navegador não tem voz. Use o Chrome, o Edge ou o Safari atualizados.' };
  escolherVoz();
  const total = speechSynthesis.getVoices().length;
  if (vozPt) return { ok: true, texto: `Voz em uso: ${vozPt.name} (${vozPt.lang}).` };
  if (!total) return { ok: false, texto: 'O navegador ainda não carregou as vozes. Toque em "Testar som" de novo em alguns segundos.' };
  return { ok: false, texto: 'Não há voz em português instalada. No Windows: Configurações → Hora e idioma → Fala → Adicionar vozes → Português (Brasil). Ou use o Chrome, que já tem voz em português.' };
}
