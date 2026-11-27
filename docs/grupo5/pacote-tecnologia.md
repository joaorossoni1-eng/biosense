# Pacote para Tecnologia — BioSense

Briefing da equipe de Biomedicina para a equipe de Tecnologia (MA3D): o que o produto precisa ter, com que regras e como saber se está pronto.

## 1. Referências anatômicas: as 8 regiões

![Mapa das 8 regiões do corpo no boneco](mapa-regioes.png)

| Região | Id no modelo | Limite anatômico (para modelagem) | O que **não** inclui |
|---|---|---|---|
| Cabeça | `regiao_cabeca` | Crânio e face, incluindo olhos, nariz, boca e orelhas | Pescoço |
| Garganta | `regiao_garganta` | Pescoço inteiro, do queixo até a base do pescoço (frente e nuca) | Ombros |
| Peito | `regiao_peito` | Tórax: da base do pescoço até a linha logo abaixo das axilas | Braços, barriga |
| Barriga | `regiao_barriga` | Abdome: abaixo das costelas até a cintura | Quadril |
| Braços | `regiao_bracos` | Do ombro até o punho, incluindo mangas | Mãos |
| Mãos | `regiao_maos` | Do punho às pontas dos dedos | — |
| Pernas | `regiao_pernas` | Do quadril até o tornozelo, incluindo bermuda ou saia | Pés |
| Pés | `regiao_pes` | Do tornozelo às pontas dos pés, incluindo calçado | — |
| Corpo todo | `corpo_todo` | Não é uma malha: acende as 8 regiões juntas | — |

As costas fazem parte da região correspondente: costas altas = peito, lombar = barriga. Na V2 não há região separada para as costas. **Dúvida levada à Prof.ª Raphaela.**

## 2. Modelos e animações

| Item | Situação | Detalhes |
|---|---|---|
| Boneco menino e boneca menina | ✅ Blender, ~26 mil triângulos cada | [`elementos-3d.md`](elementos-3d.md) e [`../modelo-blender.md`](../modelo-blender.md) |
| 4 tons de pele | ✅ | Material `pele` |
| Destaque de região (seleção e escala) | ✅ | Transição lenta, sem flash |
| "Respiração" sutil do boneco | ✅ | Desligável |
| Animações por sensação (opcional) | ⏳ | Tremer devagar (frio), coçar o braço (coceira), bocejar (cansaço), abanar-se (calor), mão na barriga (fome). Regras: até 2 s, lentas, sem som brusco, desligáveis pelo botão de movimento, **nunca** expressão de sofrimento intenso |

## 3. Regras científicas (não negociáveis)

1. **Não é diagnóstico.** Nenhuma tela sugere causa, doença ou gravidade. "Muito" é o que a criança sente, não uma avaliação clínica.
2. **Não impor resposta.** Toda etapa tem "Não sei" e "Não quero responder". O app nunca diz que uma resposta está errada.
3. **Sem mecanismo único.** Os textos não podem explicar todas as sensações por "os nervos levam ao cérebro". Algumas começam na pele, outras dentro do corpo (ver sequência na [`ficha-cientifica.md`](ficha-cientifica.md)).
4. **Subjetividade.** Cada pessoa sente do seu jeito; nenhum texto compara crianças.
5. **Linguagem simples e correta.** Frases curtas, primeira pessoa ("Eu sinto…"), sem termos técnicos na tela da criança.
6. **Revisão antes de publicar.** Todo texto novo do modo Descobrir entra com `"revisado": false` e só vira `true` depois da Prof.ª Raphaela.
7. **Sem dados da criança.** Nenhuma resposta, imagem ou voz da criança é gravada ou enviada.

## 4. Textos finais e narração

- Todos os textos e falas: [`textos-e-falas.md`](textos-e-falas.md). A fonte usada pelo app é `public/conteudo/*.json`.
- **Narração no app:** hoje usa a voz do aparelho em pt-BR. Para narração gravada, salvar arquivos `.mp3` em `public/audio/` e indicar no campo `"audio"` de cada item do JSON. O app toca o arquivo quando ele existe.
- **Narração do vídeo:** voz neural pt-BR (Microsoft Francisca), gerada com `gerar_narracao.py`.

## 5. Critérios de aceite

A versão só é aprovada se **todos** os itens abaixo passarem. A coluna "Como verificar" diz quem confere: teste automático (`npm test`) ou pessoa.

| # | Critério | Como verificar | V2 |
|---|---|---|---|
| A1 | Fluxo **O que sinto? → Onde? → Quanto? → cartão** funciona do início ao fim, sem travar | Manual (roteiro de testes T1) | ✅ |
| A2 | As 6 sensações do guia aparecem, com pictograma, nome e voz | `npm test` + manual | ✅ |
| A3 | As 8 regiões respondem ao toque no boneco e aos botões, nos dois bonecos | `npm test` (nomes) + manual | ✅ |
| A4 | Escala de 3 níveis com cor **e** bolinhas **e** voz | Manual (ver em escala de cinza) | ✅ |
| A5 | "Não sei" e "Não quero responder" em todas as etapas; nenhuma resposta obrigatória | `npm test` + manual | ✅ |
| A6 | Mais de uma sensação no mesmo cartão (até 4) | `npm test` | ✅ |
| A7 | Cartão final em texto grande, falado, com opção de imprimir | Manual | ✅ |
| A8 | "Ouvir de novo" em toda tela; som e movimento desligáveis | Manual | ✅ |
| A9 | Sem flashes, sem tempo, sem pontuação, sem mensagem de erro | Manual (observar 1 min) | ✅ |
| A10 | Alvos de toque ≥ 48 px; funciona com toque, mouse e teclado | Manual | ✅ |
| A11 | Boneco selecionável (menino/menina, 4 tons de pele); olhos, boca e cabelo não mudam de cor | `npm test` + manual | ✅ |
| A12 | Textos do Descobrir sem mecanismo único | `npm test` | ✅ |
| A13 | Textos do Descobrir revisados pela Prof.ª Raphaela (`"revisado": true`) | Docente | ⏳ |
| A14 | Aviso de "não é diagnóstico" visível para adultos | Manual (tela ⓘ) | ✅ |
| A15 | Sem login, anúncios, chat ou coleta de dados | Manual (código e rede) | ✅ |
| A16 | Funciona offline depois do primeiro acesso | Manual (modo avião) | ✅ |
| A17 | Funciona nos aparelhos da instituição parceira | Teste na visita | ⏳ |
| A18 | Pictogramas, linguagem e escala validados pelos profissionais da instituição | Visita | ⏳ |
| A19 | Modelos 3D leves (≤ 30 mil triângulos) e sem compressão Draco | `npm test` | ✅ |
