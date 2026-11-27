# Ficha científica — Grupo 5 · BioSense: O que eu sinto?

**Tema científico:** sensações corporais e percepção · **Versão:** V2 (27/11/2026) · **Revisão:** Prof.ª Dra. Raphaela Pascarelli _(pendente)_

| Campo | Conteúdo |
|---|---|
| **Nome do produto e integrantes** | **BioSense: O que eu sinto?** — Jessica Caporal, Lara Falcão e Fernanda Goveia (Biomedicina); Yan Dias e João Rossoni (Tecnologia) |
| **Faixa etária e contexto de uso** _(a confirmar com a instituição)_ | Hipótese de trabalho: crianças de 6 a 12 anos, em escola, sala de recursos, clínica ou ONG, **sempre com mediação de um adulto**. Tablet, celular ou computador |
| **Barreira de aprendizagem identificada** | Algumas crianças têm dificuldade de **perceber** sensações do próprio corpo e de **comunicá-las** (o que sentem, onde e quanto). O corpo humano costuma ser ensinado com imagens 2D e termos técnicos, sem relação com a experiência da própria criança |
| **Objetivo observável para a criança** | Com mediação, a criança **escolhe uma sensação, indica uma região no boneco e marca uma intensidade** (ou escolhe "não sei" / "não quero responder"), e **mostra o cartão final** a um adulto |

## 3 a 5 conceitos científicos essenciais

1. **Sensações começam em lugares diferentes.** Algumas são percebidas por receptores da **pele** (frio, calor, coceira, parte da dor); outras surgem de sinais de **dentro do corpo** (fome, cansaço). Não há um único mecanismo para todas.
2. **Os nervos levam informação** do corpo até o sistema nervoso central.
3. **O cérebro integra e interpreta** esses sinais; é aí que a sensação é percebida. Ele também usa sinais químicos do sangue (por exemplo, na fome).
4. **Interocepção** é a percepção do estado interno do corpo (fome, sede, cansaço, batimentos). Pode variar entre pessoas.
5. **Sensações são subjetivas:** a mesma situação pode ser sentida com intensidades diferentes por pessoas diferentes. Não existe resposta "certa".

## Sequência de telas e interações

Escolha do boneco (menino/menina, 4 tons de pele) → **1. O que sinto?** (6 sensações + Não sei + Não quero responder) → **2. Onde?** (toque no boneco ou 8 regiões + corpo todo + Não sei + Não quero) → **3. Quanto?** (pouco, médio, muito + Não sei + Não quero) → **Cartão final** falado, com opção de **contar mais uma sensação** (até 4) e **imprimir**. Modo **Descobrir**: "Como o corpo sente?" + 1 explicação por sensação. Detalhes em [`storyboard.md`](storyboard.md).

## Elementos e modelos 3D necessários

Boneco de criança em 2 versões (menino, menina), 4 tons de pele, 8 regiões tocáveis separadas, detalhes faciais fixos. Lista completa em [`elementos-3d.md`](elementos-3d.md).

## Textos, narrações e pictogramas

- **Sensações (6):** fome, frio, calor, dor, cansaço, coceira (seleção sugerida no guia do grupo).
- **Regiões (8):** cabeça, garganta, peito, barriga, braços, mãos, pernas, pés (+ corpo todo).
- **Escala (3):** pouco ●○○ · médio ●●○ · muito ●●●, com cor, bolinhas, altura de barra e voz.
- **Pictogramas próprios** para as 6 sensações, "não sei" e "não quero responder".
- Todas as falas em [`textos-e-falas.md`](textos-e-falas.md).

## Recursos de acessibilidade e controles

Fluxo fixo de 3 passos com indicador; áudio repetível em toda tela; som e movimento desligáveis; sem tempo, pontuação ou erro; alvos de toque grandes; toque, mouse e teclado; sem login nem coleta de dados; uso offline. Checklist em [`checklist-acessibilidade.md`](checklist-acessibilidade.md).

## Erros científicos que precisam ser evitados

| Evitar | Em vez disso |
|---|---|
| "Todas as sensações são nervos levando recado ao cérebro" | Explicar que algumas começam na pele, outras dentro do corpo; o cérebro integra |
| "A dor está no lugar machucado" | A dor é **percebida** pelo cérebro a partir de sinais do corpo |
| "A fome vem do estômago roncando" | A fome envolve sinais da barriga **e do sangue**, integrados no cérebro |
| Associar intensidade a gravidade ("muito = grave") | Intensidade é como a criança sente; quem avalia é um adulto/profissional |
| Sugerir causa ou diagnóstico ("dor de barriga é fome") | O app não interpreta: só ajuda a contar |
| Usar a ferramenta para **diagnóstico, triagem ou avaliação de dor** sem mediação profissional | Aviso explícito na tela "Para adultos" e no guia pedagógico |
| Impor resposta certa | Opções "não sei", "não quero responder" e mais de uma sensação |

## Referências e licenças

Lista completa em [`referencias.md`](referencias.md). Pictogramas, bonecos e textos: criação própria da equipe. Fontes Lexend e Atkinson Hyperlegible (SIL OFL 1.1). Three.js e Vite (MIT). Voz: sintetizador do próprio aparelho (não distribuída). Nenhuma imagem ou áudio de terceiros.

## Dúvidas para a Prof.ª Raphaela / Prof. Hercules

1. **(Raphaela)** As 6 sensações estão adequadas? Trocamos sede e enjoo (V1) por cansaço e coceira, seguindo o guia.
2. **(Raphaela)** As explicações do modo Descobrir simplificam sem induzir erro, especialmente fome e cansaço?
3. **(Raphaela)** "Garganta" e "peito" são adequados como regiões, ou melhor "pescoço" e "tórax/peito"?
4. **(Raphaela)** Vale incluir sensações agradáveis (ex.: "calma", "bem") para não associar o corpo só a desconforto?
5. **(Hercules)** O boneco provisório (gerado em código) atende à V2, ou devemos priorizar o modelo do Blender?
6. **(Hercules)** Limite técnico: até 4 sensações no mesmo cartão é suficiente?
7. **(Ambos)** Qual instituição parceira, quais dispositivos ela usa e a visita será dia 28/11?
