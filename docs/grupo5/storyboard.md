# Roteiro e storyboard das telas — BioSense V2

Fluxo do guia do Grupo 5: **"O que sinto?" → "Onde?" → "Quanto?"**, com cartão visual final.
Prints reais de cada tela em [`../prints/`](../prints/).

## Mapa do fluxo

```
            ┌──────────── Modo CONTAR ─────────────┐
 Escolher   │                                      │
 boneco ──► │ 1. O que sinto? ─► 2. Onde? ─► 3. Quanto? ─► CARTÃO FINAL
 (menino/   │    6 sensações     toque/8+1     pouco/        │  ├ Ouvir de novo
  menina,   │    Não sei         Não sei       médio/muito   │  ├ Contar mais uma (até 4) ─► volta ao 1
  4 tons)   │    Não quero ─┐    Não quero ─┐  Não sei       │  ├ Imprimir o cartão
            │               ▼               ▼  Não quero ─┐  │  ├ Começar de novo
            │           "Tudo bem." ◄──────────────────────┘  │  ├ Trocar a última resposta
            │           Ver o que já contei / Começar de novo │  └ Saber mais ─► modo DESCOBRIR
            └──────────────────────────────────────────────────┘
 Modo DESCOBRIR: "Como o corpo sente?" (introdução) + 1 explicação por sensação, com regiões acesas no boneco
```

## Telas

| # | Tela | O que aparece | Interação | Fala |
|---|---|---|---|---|
| 0 | **Início / aparência** | Boneco 3D girando com o dedo; Menino/Menina; 4 tons de pele | Tocar para escolher; arrastar ou ↺ ↻ para girar | Nome do boneco escolhido |
| 1 | **O que sinto?** | Progresso 1-2-3; 6 pictogramas; "Não sei"; "Não quero responder" | Tocar numa opção → "Continuar" | "O que você sente?" + nome da opção |
| 2 | **Onde?** | Sensação escolhida no topo; mini-bonecos com 8 regiões + corpo todo; "Não sei"; "Não quero" | Tocar no boneco 3D ou num botão; a região acende devagar em lavanda | "Onde você sente?" + nome da região |
| 3 | **Quanto?** | 3 botões com barra, bolinhas e cor; "Não sei"; "Não quero" | Tocar; a região do boneco muda para a cor do nível | "Quanto você sente?" + nível |
| 4 | **Cartão final** | "Mostre para um adulto"; uma linha por sensação (pictograma, frase, bolinhas, nível); boneco com cada região na cor do seu nível, pulsando devagar | Ouvir de novo; contar mais uma; imprimir; começar de novo; trocar a última; saber mais | Todas as frases, em ordem |
| 5 | **Não quero responder** | "Tudo bem. Você não precisa responder agora. Pode contar quando quiser." | Ver o que já contei / Começar de novo | A mesma frase |
| 6 | **Descobrir** | 6 sensações; cartão com "Como o corpo sente?" ou a explicação escolhida; selo "em revisão científica" | Escolher; Ouvir; "Contar que eu sinto…" leva ao passo 2 já com a sensação | Título + texto |
| 1a | **Ver um exemplo** | Faixa "Exemplo" no topo; o app escolhe dor → barriga → médio e mostra o cartão | Só assistir; "Parar o exemplo" a qualquer momento | "Veja um exemplo…" e, no fim, "Agora é a sua vez" |
| 1b | **Preciso de ajuda** | Botão em todas as etapas | Vai ao cartão com "Preciso de ajuda para explicar o que sinto." | A mesma frase |
| 7 | **Meu corpo está mudando** (opcional) | Abertura + 6 cenas (ver [`meu-corpo.md`](meu-corpo.md)); progresso "Parte X de 6"; ilustração; atividade | Voltar / Continuar; Ouvir; atividades por toque, arrasto ou teclado | Título, texto e instrução de cada cena |
| — | **Para adultos** (ⓘ) | Uso como apoio à comunicação; **não usar para diagnóstico, triagem ou avaliação de dor sem mediação profissional**; não há resposta certa; privacidade; controles | Escolher a ordem das perguntas; ligar "Meu corpo está mudando"; fechar | — |

## Exemplos de cartão final

| Escolhas | Cartão |
|---|---|
| Dor · barriga · muito | "Eu sinto dor na barriga." ●●● Muito |
| Coceira · braços · médio | "Eu sinto coceira nos braços." ●●○ Médio |
| Frio · corpo todo · pouco | "Eu sinto frio no corpo todo." ●○○ Pouco |
| Não sei · não sei · não sei | "Eu sinto alguma coisa. Não sei o que é. Não sei onde." Não sei quanto. |
| Cansaço · não sei onde · médio | "Eu sinto cansaço. Não sei onde." ●●○ Médio |
