# Registro da evolução — BioSense

Histórico das decisões de projeto: o que mudou, por quê e com base em qual feedback.

## Linha do tempo

| Data | Etapa | Marco |
|---|---|---|
| 19–23/10 | Checkpoint 1 | Problema, solução, identidade visual e pitch definidos |
| 20/10 | Protótipo V1 | Fluxo completo onde → o quê → quanto → resumo funcionando |
| 03/11 | Repositório público | Projeto publicado no GitHub e no GitHub Pages |
| 09–13/11 | Checkpoint 2 | Protótipo V1, documentação e vídeo |
| 16–19/11 | Testes cruzados | _preencher_ |
| 27/11 | V2 | Fluxo e conteúdo ajustados ao guia do Grupo 5; entrega mínima do grupo |
| 30/11–04/12 | Visita à instituição | _preencher_ |

## Decisões já tomadas na V1

| # | Decisão | Motivo | Origem |
|---|---|---|---|
| D1 | Fluxo fixo em 3 perguntas, sempre na mesma ordem (V1: onde → o quê → quanto; ver D10) | Previsibilidade, diretriz de acessibilidade do BioDesign | Diretrizes do programa |
| D2 | Escala em cor + bolinhas + altura + voz | A intensidade não pode depender só da cor (daltonismo e compreensão) | Diretrizes de acessibilidade / WCAG |
| D3 | Botões de som e de movimento sempre visíveis no topo | Carga sensorial controlada | Diretrizes de acessibilidade |
| D4 | Sem login, sem dados salvos, uso offline | Privacidade de crianças; escolas com internet instável | Diretrizes de acessibilidade |
| D5 | Opção "Corpo todo" no passo "Onde?" | Frio, calor e cansaço nem sempre têm um lugar só | Revisão interna do conteúdo |
| D6 | Boneco trocado de formas abstratas para uma criança com rosto, roupa e cabelo | O primeiro boneco parecia pouco humano e pouco amigável | Feedback da equipe (20/10) |
| D7 | Dois bonecos: menino e menina | Para mais crianças se reconhecerem no boneco | Feedback da equipe (20/10) |
| D8 | Olhos, cabelo e boca não mudam de cor ao selecionar a cabeça | O rosto "sumia" quando a cabeça acendia | Teste interno |
| D9 | Conteúdo em JSON, separado do código | A equipe de Processos Biológicos edita textos sem programar | Divisão de papéis |

## Decisões da V2 (guia do Grupo 5, 27/11)

| # | Decisão | Motivo | Origem |
|---|---|---|---|
| D10 | Ordem trocada para **O que sinto? → Onde? → Quanto?** | Roteiro pedido no guia do grupo; a criança parte da sensação, não do lugar | Guia do Grupo 5 |
| D11 | Sensações: **fome, frio, calor, dor, cansaço, coceira** (saíram sede e enjoo) | Seleção sugerida no guia; coceira e frio/calor ilustram a pele, fome e cansaço o interior do corpo | Guia do Grupo 5 |
| D12 | **"Não sei"** e **"Não quero responder"** em todas as etapas, com tela acolhedora "Tudo bem" | Sensações são subjetivas; não impor resposta | Pontos de atenção do guia |
| D13 | **Mais de uma sensação** no mesmo cartão (até 4), cada região na cor do seu nível | Pedido do guia "quando tecnicamente possível" | Pontos de atenção do guia |
| D14 | **4 tons de pele** além de menino/menina | "Boneco 3D inclusivo e selecionável" | Briefing do guia |
| D15 | Cartão final **imprimível** | "Possível cartão visual final" | Briefing do guia |
| D16 | Tela "Como o corpo sente?" e textos reescritos: pele, nervos e cérebro, **com mecanismos diferentes** por sensação | Evitar reduzir todas as sensações a um único mecanismo | Guia do Grupo 5 |
| D17 | Aviso explícito: **não usar para diagnóstico, triagem ou avaliação de dor sem mediação profissional** | Ponto de atenção para validação científica | Guia do Grupo 5 |
| D18 | No celular, seletor de aparência movido para baixo | Cobria o rosto do boneco | Teste interno |
| D19 | Voz: preferir a voz instalada no aparelho e repetir com ela se a voz online falhar; botão "Testar som" | Sem som no Microsoft Edge | Teste da equipe (27/11) |
| D20 | Lógica do cartão separada em `frases.js` + testes automáticos (15, depois 25 com os modelos 3D) rodando antes de cada publicação | Qualidade técnica e evitar regressões ao editar o conteúdo | Critérios do Checkpoint 2 |
| D21 | Bonecos modelados no Blender (menino e menina, ~26 mil triângulos), gerados por script versionado em `tools/blender/`; guia de exportação corrigido (sem Draco, sem malha única com armature) | Substituir as formas geradas em código; o guia antigo permitia exportar com Draco, que o app não abre | Equipe (27/11) |

## Feedback recebido e decisões futuras

| # | Feedback | Quem deu | Decisão | Feito em |
|---|---|---|---|---|
| F1 | | Testes cruzados | | |
| F2 | | Revisão científica | | |
| F3 | | Instituição parceira | | |

## Comparação V1 × V2

Prints da V1: [`../prints/v1/`](../prints/v1/) · Prints da V2: [`../prints/`](../prints/)

| Aspecto | V1 | V2 |
|---|---|---|
| Boneco 3D | Formas geradas no código | Modelos do Blender (menino e menina) |
| Voz | Voz do aparelho | _Narração gravada?_ |
| Textos do Descobrir | Rascunho, "em revisão" | _Validados?_ |
| Pictogramas | Desenhos próprios | _Mantidos ou ARASAAC?_ |
| Aparência do boneco | Menino e menina | Menino e menina + 4 tons de pele |
| Fluxo | Onde → O quê → Quanto | O que sinto → Onde → Quanto |
| Sensações | Dor, fome, sede, enjoo, frio, calor | Fome, frio, calor, dor, cansaço, coceira |
| Respostas livres | — | Não sei / Não quero responder |
| Cartão final | 1 sensação | Até 4 sensações, imprimível |
| Testado com | Equipe | _Colegas, professora e instituição_ |
