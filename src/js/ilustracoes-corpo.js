// Ilustrações do módulo "Meu corpo está mudando".
// Traço simples, cores calmas, sem sangue em destaque nem imagens assustadoras (parecer técnico).

// Esquema do sistema reprodutor, visto de frente. Cada parte tem data-parte para ser destacada.
export const ESQUEMA_UTERO = `<svg class="esquema" viewBox="0 0 320 260" role="img" aria-labelledby="esq-tit">
  <title id="esq-tit">Esquema do útero, dos ovários, do endométrio e da vagina</title>
  <g class="parte" data-parte="ovarios">
    <path d="M112 78 C 86 60, 64 64, 52 84" class="tubo"/>
    <path d="M208 78 C 234 60, 256 64, 268 84" class="tubo"/>
    <ellipse cx="44" cy="100" rx="22" ry="15"/>
    <ellipse cx="276" cy="100" rx="22" ry="15"/>
  </g>
  <g class="parte" data-parte="utero">
    <path d="M104 70 C 104 52, 216 52, 216 70 C 216 118, 190 150, 176 166 L 144 166 C 130 150, 104 118, 104 70 Z"/>
  </g>
  <g class="parte" data-parte="endometrio">
    <path d="M124 76 C 124 66, 196 66, 196 76 C 196 110, 178 136, 168 150 L 152 150 C 142 136, 124 110, 124 76 Z"/>
  </g>
  <g class="parte" data-parte="vagina">
    <path d="M146 166 L 174 166 L 178 236 C 178 244, 142 244, 142 236 Z"/>
  </g>
  <g class="rotulos" aria-hidden="true">
    <text x="44" y="138" text-anchor="middle" data-rotulo="ovarios">Ovário</text>
    <text x="276" y="138" text-anchor="middle" data-rotulo="ovarios">Ovário</text>
    <line x1="216" y1="96" x2="246" y2="160" data-rotulo="utero"/><text x="250" y="176" data-rotulo="utero">Útero</text>
    <line x1="132" y1="104" x2="70" y2="172" data-rotulo="endometrio"/><text x="8" y="190" data-rotulo="endometrio">Endométrio</text>
    <line x1="178" y1="214" x2="214" y2="226" data-rotulo="vagina"/><text x="218" y="232" data-rotulo="vagina">Vagina</text>
  </g>
</svg>`;

const s = (corpo) => `<svg viewBox="0 0 48 48" aria-hidden="true">${corpo}</svg>`;
const T = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

export const ICONES_CORPO = {
  crescer: s(`<path d="M16 40V14M10 20l6-6 6 6" ${T}/><path d="M30 40V26h8v14" ${T}/>`),
  mamas: s(`<path d="M14 8c0 6 4 8 10 8s10-2 10-8M10 40l2-20c1-3 5-4 12-4s11 1 12 4l2 20z" ${T}/>`),
  pelos: s(`<path d="M12 36c2-10 0-16-2-22M20 38c1-12 0-18 0-26M28 38c0-12 2-18 4-24M36 36c-1-8 0-14 2-20" ${T}/>`),
  menstruacao: s(`<path d="M24 6c6 9 12 16 12 23a12 12 0 0 1-24 0c0-7 6-14 12-23z" ${T}/><path d="M18 30a6 6 0 0 0 6 6" ${T}/>`),
  absorvente: s(`<rect x="14" y="6" width="20" height="36" rx="10" ${T}/><rect x="19" y="14" width="10" height="20" rx="5" ${T}/>`),
  calcinha: s(`<path d="M6 12h36v6c-6 2-10 7-12 16-1 4-2 6-6 6s-5-2-6-6c-2-9-6-14-12-16z" ${T}/><path d="M6 15h36" ${T}/>`),
  saquinho: s(`<path d="M12 16h24l-3 26H15zM18 16c0-5 3-8 6-8s6 3 6 8" ${T}/>`),
  lenco: s(`<rect x="8" y="14" width="32" height="24" rx="4" ${T}/><path d="M18 14c0-4 12-4 12 0" ${T}/>`),
  bola: s(`<circle cx="24" cy="24" r="16" ${T}/><path d="M8 24h32M24 8c6 5 6 27 0 32M24 8c-6 5-6 27 0 32" ${T}/>`),
  lapis: s(`<path d="M10 38l4-10 20-20 6 6-20 20zM14 28l6 6" ${T}/>`),
  pessoa: s(`<circle cx="24" cy="14" r="7" ${T}/><path d="M10 42c0-9 6-15 14-15s14 6 14 15" ${T}/>`),
  alerta: s(`<path d="M24 6l19 34H5z" ${T}/><path d="M24 19v10M24 34v1" ${T}/>`)
};
