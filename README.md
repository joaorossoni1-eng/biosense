<p align="center">
  <img src="assets/identidade/biosense-logo.svg" alt="Logo BioSense: boneco azul com um ponto na barriga e três ondas de intensidade, ao lado do nome BioSense e da frase O que eu sinto?" width="460">
</p>

<p align="center">
  <strong>Um boneco 3D que ajuda crianças a dizer o que sentem, onde sentem e quanto sentem.</strong><br>
  FMU Tech Inovação 2026.2 · BioDesign Inclusivo (Compartilhe Docência Level Up) · ODS 3 e ODS 4
</p>

<p align="center">
  <a href="#produto-v2">Produto</a> ·
  <a href="#evolução-desde-o-checkpoint-1">Evolução</a> ·
  <a href="#como-executar">Como executar</a> ·
  <a href="#1-descrição-do-problema">Problema</a> ·
  <a href="#2-proposta-de-solução-tecnológica">Solução</a> ·
  <a href="#3-identidade-visual">Identidade visual</a> ·
  <a href="#4-pitch-inicial">Pitch</a> ·
  <a href="#5-equipe">Equipe</a> ·
  <a href="#6-organização-do-repositório">Repositório</a>
</p>

<p align="center">
  <a href="https://joaorossoni1-eng.github.io/biosense/"><strong>▶ Abrir o protótipo</strong></a> ·
  <a href="https://youtu.be/9odIDE7xhOQ"><strong>🎬 Vídeo de demonstração</strong></a>
</p>

---

## Status

| Etapa | Período | Situação |
|---|---|---|
| Checkpoint 1 — Ideação | 19/10 a 23/10 | ✅ Entregue |
| **Checkpoint 2 — Protótipo e evolução** | 09/11 a 27/11 | ✅ Protótipo V2 funcional, publicado, testado e com vídeo |
| Visita à instituição | 28/11 a 04/12 | ⏳ Validar pictogramas, linguagem e escala com os profissionais |
| BioDesign Day / Apresentação final | 07/12 e 08/12 | ⏳ |

---

## Produto (V2)

O BioSense é uma aplicação web em 3D. A criança escolhe o boneco e conta o que sente em **três passos, sempre na mesma ordem (o adulto pode escolher qual)**. No fim, o app mostra e fala um **cartão visual** para ela mostrar a um adulto.

| Etapa | O que acontece |
|---|---|
| **Aparência** | Menino ou menina e **4 tons de pele**, para a criança se reconhecer. Fica salvo no aparelho |
| **1. O que sinto?** | 6 sensações com pictograma, nome e voz: **fome, frio, calor, dor, cansaço, coceira** |
| **2. Onde?** | Toque direto no boneco 3D (*raycasting*) ou em 8 regiões + "corpo todo". A região acende devagar |
| **3. Quanto?** | Pouco ●○○ · médio ●●○ · muito ●●● — cor, bolinhas, altura de barra e voz. O boneco pinta a região na cor do nível |
| **Em todas as etapas** | **"Não sei"** e **"Não quero responder"**. Não existe resposta certa |
| **Cartão final** | Uma linha por sensação: dá para **contar mais de uma** (até 4), cada região colorida no seu nível. Ouvir de novo, **imprimir**, trocar a última resposta, começar de novo |
| **Modo Descobrir** | "Como o corpo sente?" (pele, nervos e cérebro) + uma explicação por sensação, sem reduzir tudo a um único mecanismo, em **3 níveis**: iniciante, intermediário e aprofundamento |
| **Ajuda** | **"Ver um exemplo"** demonstra uma rodada antes de começar; **"Não consigo localizar"** na etapa Onde; **"Preciso de ajuda"** em todas as etapas |
| **Para adultos** | Escolhe a **ordem das perguntas** (O que sinto → Onde → Quanto, ou Onde → O que sinto → Quanto) e liga o módulo **"Meu corpo está mudando"** |
| **Meu corpo está mudando** | Módulo opcional sobre puberdade e menstruação (9 a 15 anos): 6 cenas curtas com voz, esquema do útero, montar a bolsinha, arrastar o absorvente, ordenar a troca, "o que posso sentir" e "quem pode me ajudar". Detalhes em [`docs/grupo5/meu-corpo.md`](docs/grupo5/meu-corpo.md) |

> **O BioSense não é ferramenta de diagnóstico, triagem clínica ou avaliação de dor.** É um apoio à comunicação, sempre com mediação de um adulto.

### Vídeo de demonstração

[![Vídeo de demonstração do BioSense](https://img.youtube.com/vi/9odIDE7xhOQ/hqdefault.jpg)](https://youtu.be/9odIDE7xhOQ)

2min51, com narração e legendas, mostrando os bonecos do Blender: escolha do boneco, o que sinto → onde → quanto, cartão com mais de uma sensação, "não sei" / "não quero responder", modo Descobrir, controles e versão de celular. [Roteiro](docs/roteiro-video.md).

### Prints

| 1. O que sinto? | 2. Onde? | 3. Quanto? |
|---|---|---|
| <img src="docs/prints/v2-01-oque.png" alt="Etapa O que sinto: seis sensações, Não sei e Não quero responder" width="300"> | <img src="docs/prints/v2-02-onde.png" alt="Etapa Onde: braços selecionados" width="300"> | <img src="docs/prints/v2-03-quanto.png" alt="Etapa Quanto: médio selecionado" width="300"> |

| Cartão com 3 sensações | Não quero responder | Descobrir (menina, tom 4) |
|---|---|---|
| <img src="docs/prints/v2-04-cartao.png" alt="Cartão: coceira nos braços médio, dor na barriga muito, e alguma coisa sem saber o quê" width="300"> | <img src="docs/prints/v2-06-nao-quero.png" alt="Tela Tudo bem, você não precisa responder agora" width="300"> | <img src="docs/prints/v2-08-descobrir-cansaco.png" alt="Modo Descobrir: de onde vem o cansaço" width="300"> |

| Cartão impresso | Celular |
|---|---|
| <img src="docs/prints/v2-05-impressao.png" alt="Versão para impressão do cartão" width="300"> | <img src="docs/prints/v2-09-celular.png" alt="Tela inicial no celular" width="140"> |

| Para adultos: ordem e módulo | Meu corpo: o que é a menstruação | Meu corpo: trocar o absorvente |
|---|---|---|
| <img src="docs/prints/v2-10-para-adultos.png" alt="Diálogo Para adultos com a escolha da ordem das perguntas e a opção do módulo Meu corpo está mudando" width="300"> | <img src="docs/prints/v2-11-meu-corpo-esquema.png" alt="Esquema do útero com a vagina destacada no passo 3" width="300"> | <img src="docs/prints/v2-12-meu-corpo-troca.png" alt="Absorvente colocado na calcinha e passos da troca em ordem" width="300"> |

### Acessibilidade

Checklist completo: [`docs/grupo5/checklist-acessibilidade.md`](docs/grupo5/checklist-acessibilidade.md).

| Diretriz | No produto |
|---|---|
| Previsibilidade | 3 etapas fixas, progresso 1-2-3, Voltar/Continuar sempre no mesmo lugar |
| Carga sensorial | Transições lentas, sem flash; **som** e **movimento** desligáveis; respeita "reduzir movimento"; fundo Areia |
| Comunicação múltipla | Pictograma + texto + voz; "ouvir de novo" em toda tela |
| Sem pressão | Sem tempo, pontuação ou erro; "não sei" e "não quero responder" sempre disponíveis |
| Autonomia | Alvos de toque grandes; toque, mouse e teclado; boneco selecionável |
| Privacidade | Sem login, anúncios, chat ou coleta. As respostas somem ao fechar a página |
| Offline | PWA instalável |

### O que ainda é provisório

| Item | Hoje | Próximo passo |
|---|---|---|
| Bonecos 3D | ✅ **Modelos do Blender** (menino e menina, ~26 mil triângulos cada), com reserva em código | Ajustes finos de modelagem pelo MA3D ([como editar](docs/modelo-blender.md)) |
| Voz | Voz do aparelho em pt-BR | Narração gravada (o app já toca arquivos indicados no JSON) |
| Textos do Descobrir | Marcados "em revisão científica" | Revisão da Prof.ª Raphaela |
| Pictogramas e escala | Criação própria | Validar com os profissionais da instituição |

---

## Evolução desde o Checkpoint 1

| No Checkpoint 1 (proposta) | No Checkpoint 2 (entregue) |
|---|---|
| Ideia de um boneco 3D para comunicar sensações | **Protótipo funcionando e publicado**, instalável e offline |
| Fluxo planejado: onde → o quê → quanto | Fluxo **o que sinto → onde → quanto → cartão**, com toque direto no boneco 3D |
| 6 sensações provisórias (com sede e enjoo) | 6 sensações do guia do grupo: **fome, frio, calor, dor, cansaço, coceira** |
| Uma sensação por vez | **Mais de uma sensação** no mesmo cartão (até 4), **imprimível** |
| Boneco único, formas simples | **Menino e menina modelados no Blender** + **4 tons de pele** |
| — | **"Não sei"** e **"Não quero responder"** em todas as etapas |
| Modo Descobrir previsto | Modo Descobrir com introdução **pele, nervos e cérebro** e mecanismos diferentes por sensação |
| Identidade visual | Identidade aplicada no app (cores, fontes, pictogramas próprios) |
| — | **41 testes automáticos** rodando antes de cada publicação |
| — | Vídeo de demonstração narrado, documentação de entrega e ficha científica |

### Retornos dos professores incorporados

O **guia de trabalho do Grupo 5** (Prof.ª Raphaela Pascarelli e Prof. Hercules Ramos) pediu ajustes, e todos entraram na V2:

| Retorno | Como foi atendido |
|---|---|
| Roteiro em três passos: "O que sinto?" → "Onde?" → "Quanto?" | Ordem do fluxo trocada |
| Sensações sugeridas: fome, frio, calor, dor, cansaço, coceira | Lista adotada; pictogramas novos para cansaço e coceira |
| Permitir "não sei", "não quero responder" e mais de uma sensação | Implementado em todas as etapas, com tela acolhedora e cartão com até 4 sensações |
| Sensações são subjetivas: não impor resposta certa | Nenhuma resposta é obrigatória; o app não interpreta nem corrige |
| Explicação simples sobre pele, nervos e cérebro, sem mecanismo único | Tela "Como o corpo sente?" e textos reescritos (verificado por teste automático) |
| Não usar para diagnóstico, triagem ou avaliação de dor sem mediação | Aviso na tela "Para adultos", no guia pedagógico e na ficha científica |
| Boneco 3D inclusivo e selecionável | Menino/menina + 4 tons de pele |
| Cartão visual final | Cartão na tela + impressão |

### Parecer técnico complementar (27/11)

| Pedido do parecer | Como foi atendido |
|---|---|
| Personalização; sequência "onde → o quê → quanto" | O adulto escolhe a ordem; as duas sequências funcionam |
| "Não sei", "não quero responder", "não consigo localizar" e ajuda do adulto | Todas as opções nas etapas; "Preciso de ajuda" entra no cartão |
| Exemplo demonstrado antes de jogar | Botão "Ver um exemplo" |
| Escolha de dificuldade em vez de supor pela idade | 3 níveis no Descobrir |
| Novo módulo "Meu corpo está mudando — entendendo a menstruação" | Construído, com as 6 cenas e as 4 interações propostas; em revisão científica |
| Critérios de teste e público até 15 anos | No roteiro de testes e em toda a documentação |

Resposta completa: [`docs/entrega/parecer-complementar.md`](docs/entrega/parecer-complementar.md). Todas as decisões, com motivo e origem: [`docs/entrega/registro-evolucao.md`](docs/entrega/registro-evolucao.md) (D1–D28). Prints da V1 em [`docs/prints/v1/`](docs/prints/v1/).

---

## Entregas de Biomedicina (Grupo 5)

Índice completo das 6 entregas pedidas a todos os grupos e da entrega mínima do Grupo 5: [`docs/grupo5/`](docs/grupo5/README.md).

| Entrega do guia | Documento |
|---|---|
| 1. Ficha do público e da necessidade | [`ficha-cientifica.md`](docs/grupo5/ficha-cientifica.md) |
| 2. Conteúdo científico (mensagens, sequência do processo, glossário, referências) | [`ficha-cientifica.md`](docs/grupo5/ficha-cientifica.md) · [`glossario.md`](docs/grupo5/glossario.md) · [`referencias.md`](docs/grupo5/referencias.md) |
| 3. Roteiro de telas e storyboard | [`storyboard.md`](docs/grupo5/storyboard.md) |
| 4. Orientações de acessibilidade | [`checklist-acessibilidade.md`](docs/grupo5/checklist-acessibilidade.md) |
| 5. Pacote para Tecnologia (mapa anatômico, regras, critérios de aceite) | [`pacote-tecnologia.md`](docs/grupo5/pacote-tecnologia.md) |
| 6. Teste e revisão da V1 | [`revisao-v1.md`](docs/grupo5/revisao-v1.md) |

### Entrega mínima do Grupo 5

| Item exigido | Documento |
|---|---|
| Ficha científica (1–2 páginas) | [`docs/grupo5/ficha-cientifica.md`](docs/grupo5/ficha-cientifica.md) |
| Roteiro / storyboard das telas | [`docs/grupo5/storyboard.md`](docs/grupo5/storyboard.md) |
| Glossário | [`docs/grupo5/glossario.md`](docs/grupo5/glossario.md) |
| Textos e falas finais | [`docs/grupo5/textos-e-falas.md`](docs/grupo5/textos-e-falas.md) |
| Referências | [`docs/grupo5/referencias.md`](docs/grupo5/referencias.md) |
| Lista de elementos 3D | [`docs/grupo5/elementos-3d.md`](docs/grupo5/elementos-3d.md) |
| Checklist de acessibilidade | [`docs/grupo5/checklist-acessibilidade.md`](docs/grupo5/checklist-acessibilidade.md) |
| Módulo "Meu corpo está mudando" (roteiro, revisão e referências) | [`docs/grupo5/meu-corpo.md`](docs/grupo5/meu-corpo.md) |
| Resposta ao parecer técnico complementar | [`docs/entrega/parecer-complementar.md`](docs/entrega/parecer-complementar.md) |

## Pacote de entrega (BioDesign Inclusivo)

| # | Item exigido | Documento | Situação |
|---|---|---|---|
| 1 | Produto publicado + versão offline | [App no ar](https://joaorossoni1-eng.github.io/biosense/) (PWA instalável) | ✅ V2 |
| 2 | Guia pedagógico | [`docs/entrega/guia-pedagogico.md`](docs/entrega/guia-pedagogico.md) | 📝 Ajustar após a visita |
| 3 | Manual de uso | [`docs/entrega/manual-de-uso.md`](docs/entrega/manual-de-uso.md) | ✅ |
| 4 | Ficha técnica (créditos e licenças) | [`docs/entrega/ficha-tecnica.md`](docs/entrega/ficha-tecnica.md) | 📝 Faltam RAs e licença do projeto |
| 5 | Registro da evolução V1 → V2 | [`docs/entrega/registro-evolucao.md`](docs/entrega/registro-evolucao.md) | ✅ V2 registrada; falta feedback externo |

**Testes e validação:** [roteiro dos testes cruzados](docs/testes/roteiro-testes-cruzados.md) · [relatório de testes](docs/testes/relatorio-de-testes.md)
**Apresentação final:** [roteiro do pitch de 5 min e do vídeo final](docs/apresentacao/pitch-5min.md)

---

## Como executar

**Pré-requisito:** [Node.js](https://nodejs.org) 18 ou mais recente.

```bash
git clone https://github.com/joaorossoni1-eng/biosense.git
cd biosense
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`). Para testar no celular na mesma rede Wi-Fi: `npm run dev -- --host` e abra o endereço "Network" no celular.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento, recarrega a cada alteração |
| `npm run build` | Gera a versão final em `dist/` |
| `npm run preview` | Abre a versão final localmente (com modo offline ativo) |
| `npm test` | Roda os 41 testes automáticos (conteúdo, lógica do cartão, ordem das perguntas, módulo "Meu corpo" e modelos 3D) |

**Publicação:** a cada `push` na branch `main`, o GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) gera o build e publica no GitHub Pages. Na primeira vez, ative em **Settings → Pages → Source: GitHub Actions**.

**Editar o conteúdo sem programar:** textos, frases e cores da escala ficam em [`public/conteudo/`](public/conteudo/). Para trocar a explicação da fome, por exemplo, edite `sensacoes.json` e faça o commit.

### Arquitetura do código

```
index.html ──► src/js/main.js ──────── estado do fluxo, telas, eventos (Contar e Descobrir)
                 ├── frases.js ─────── lógica pura: frase do cartão, cores por nível  ◄── testada
                 ├── boneco.js ─────── cena Three.js: bonecos, 8 regiões, toque (raycasting), GLB
                 ├── voz.js ────────── fala: arquivo gravado → voz do aparelho (com proteções p/ Edge/Chrome)
                 └── icones.js ─────── pictogramas SVG, bolinhas da escala, mini-boneco
               public/conteudo/*.json ─ sensações, regiões, escala e textos (editáveis sem programar)
```

**Dados:** não há backend nem dados de usuário. O conteúdo vem de arquivos JSON em `public/conteudo/` (os "dados" do app), e as respostas da criança ficam só na memória da página e somem ao fechar. Apenas as preferências de som, movimento e aparência do boneco ficam no aparelho.

**Testes:** `tests/conteudo.test.js` confere se o conteúdo está completo e coerente com o boneco 3D (ids das regiões, pictogramas, 6 sensações, escala); `tests/frases.test.js` testa a montagem do cartão, inclusive "não sei" e mais de uma sensação; `tests/modelos.test.js` abre os bonecos do Blender e confere as 8 regiões, o material `pele`, os detalhes `fixo_`, a ausência de Draco e o limite de triângulos. O GitHub Actions roda `npm test` antes de publicar: se um teste falhar, o site não é atualizado.

### Tecnologias utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| Three.js | 0.170 | Cena 3D, iluminação, giro do boneco (OrbitControls), toque nas regiões (Raycaster), carregamento de GLB (GLTFLoader) |
| Vite | 6 | Servidor de desenvolvimento e build |
| JavaScript (ES2022), HTML, CSS | — | Interface, sem framework |
| Web Speech API | — | Voz em pt-BR do aparelho (prefere a voz instalada; funciona offline) |
| Service Worker + Web App Manifest | — | PWA e uso offline |
| Lexend e Atkinson Hyperlegible | OFL | Tipografia, incluída no projeto para funcionar offline |
| node:test (Node.js) | 18+ | Testes automáticos, sem dependências extras |
| GitHub Actions + GitHub Pages | — | Testes + publicação automática |
| Blender (bpy) → glTF/GLB | 5.3 | Modelagem dos bonecos por script (`tools/blender/`), exportação em GLB |

---

## 1. Descrição do problema

### Título oficial

**BioSense: O que eu sinto?** — sentidos e interocepção

### O problema

**Interocepção** é a capacidade de perceber o que acontece dentro do próprio corpo: fome, sede, dor, cansaço, frio, calor. É ela que permite à criança perceber que algo não vai bem e pedir ajuda.

Para muitas crianças com Transtorno do Espectro Autista (TEA), deficiência intelectual ou dificuldades de linguagem, **perceber** uma sensação e **comunicá-la** são dois desafios distintos:

- **Perceber:** a literatura científica aponta diferenças de interocepção no autismo, com relatos de pouca consciência de fome, sede, dor e necessidade de ir ao banheiro. Um estudo com crianças e adultos encontrou prejuízo na precisão interoceptiva em crianças autistas, mas não em adultos, o que reforça a importância de intervir na infância (Nicholson et al., 2019; Palser et al., 2019).
- **Comunicar:** mesmo quando percebe a sensação, a criança pode não ter palavras para dizer *o quê*, *onde* e *quanto*. Um "dói" pode significar dor de barriga leve ou dor forte no ouvido. Algumas crianças só demonstram a dor quando ela já está intensa.

O resultado é uma barreira de **saúde e bem-estar**: dores e desconfortos passam despercebidos, sobram crises que adultos interpretam como comportamento, e professores, cuidadores e terapeutas ficam sem uma ferramenta simples para perguntar "o que você está sentindo?".

No ensino de Ciências, o corpo humano costuma chegar por imagens 2D e termos técnicos. Falta um recurso que una **conhecimento do corpo** e **autoconhecimento**: aprender onde ficam a barriga e a garganta e, ao mesmo tempo, aprender a dizer "minha garganta está doendo muito".

### Recorte do projeto

O BioSense **não diagnostica** nem substitui profissionais de saúde. É um **apoio à comunicação** e à **educação sobre o corpo**, usado com mediação de um adulto (professor, terapeuta ou cuidador).

> **Pergunta do projeto:** como um boneco 3D interativo pode ajudar crianças com necessidades educacionais específicas a identificar e comunicar *o que* sentem, *onde* sentem e *com que intensidade*?

### Público-alvo e contexto

| | |
|---|---|
| **Usuário principal** | Crianças e adolescentes de aproximadamente 6 a 15 anos (parecer complementar: "até 15 anos") com TEA, TDAH, deficiência intelectual, dificuldades de linguagem ou outras necessidades educacionais específicas |
| **Mediadores** | Professores de sala comum e de AEE (Atendimento Educacional Especializado), terapeutas ocupacionais, fonoaudiólogos, psicólogos e famílias |
| **Contexto de uso** | Escola, sala de recursos, clínica/ONG ou casa, em tablet, celular ou computador, sempre com um adulto por perto |
| **Instituição parceira** | Escola ou ONG que atende esse público (a definir com os docentes; o produto final será doado a ela) |

### Bases de dados públicas e reais

**Dimensionamento do público (dados oficiais)**

| Base | O que mostra | Uso no projeto |
|---|---|---|
| **IBGE — Censo Demográfico 2022: Pessoas com Deficiência e Pessoas Diagnosticadas com TEA** ([notícia oficial](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/43464) · [SIDRA](https://sidra.ibge.gov.br)) | 2,4 milhões de pessoas com diagnóstico de autismo no Brasil (1,2% da população), sendo cerca de 1,1 milhão de 0 a 14 anos. São Paulo é o estado com mais diagnósticos (547.545). O mesmo levantamento contou 14,4 milhões de pessoas com deficiência entre os brasileiros de 2 anos ou mais | Tamanho e faixa etária do público; recorte por estado e município para a instituição parceira |
| **INEP — Censo Escolar 2024** ([microdados](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/censo-escolar)) | As matrículas de estudantes com TEA na educação básica passaram de 636.202 (2023) para 918.877 (2024), alta de 44,4%; a educação especial cresceu 58,7% em relação a 2020 | Mostra a demanda crescente nas escolas por recursos acessíveis; recorte por município e etapa de ensino |

**Fundamentação científica (interocepção)**

| Fonte | Contribuição |
|---|---|
| Nicholson, T. et al. (2019). *Interoception is impaired in children, but not adults, with autism spectrum disorder.* Journal of Autism and Developmental Disorders | Diferença de interocepção concentrada na infância: justifica o foco em crianças |
| Palser, E. R. et al. (2019). *Dissociation in how core autism features relate to interoceptive dimensions: evidence from cardiac awareness in children.* Journal of Autism and Developmental Disorders | Revisa relatos de baixa percepção de fome, sede, dor e necessidades fisiológicas no autismo |
| Mass General — Lurie Center for Autism: *Autism and Interoception* | Material de divulgação para famílias; descreve dificuldade de identificar sensações e de perceber a dor antes que fique intensa |
| Mahler, K. *Interoception: The Eighth Sensory System* | Referência prática de atividades de interocepção usada por terapeutas |

**Recursos abertos que serão usados no produto**

| Recurso | Uso |
|---|---|
| **ARASAAC** — pictogramas de Comunicação Aumentativa e Alternativa ([arasaac.org](https://arasaac.org), licença CC BY-NC-SA) | Pictogramas das sensações e das partes do corpo, já familiares a muitas crianças que usam pranchas de comunicação |

> A curadoria científica (Processos Biológicos) vai revisar e ampliar esta lista na etapa de validação, incluindo artigos em português.

---

## 2. Proposta de solução tecnológica

### Como a solução ataca o problema

O BioSense é uma **aplicação web em 3D** com um boneco amigável que a criança gira e toca. A comunicação de uma sensação acontece em **três perguntas curtas, sempre na mesma ordem**:

```
1. O QUE SINTO? →  escolhe um pictograma de sensação (com áudio)
2. ONDE?        →  toca a parte do corpo no boneco 3D (a região acende devagar)
3. QUANTO?      →  escolhe a intensidade em 3 níveis: pouco · médio · muito
   (em todas as etapas: "Não sei" e "Não quero responder")
        ↓
CARTÃO: o boneco mostra cada sensação no lugar certo e uma voz diz a frase completa
        "Eu sinto dor na barriga. Muito."  → a criança mostra ou imprime para o adulto
```

> Ordem atualizada na V2, seguindo o guia do Grupo 5. Na proposta do Checkpoint 1 o fluxo começava por "Onde?".

Além do modo **Contar** (comunicação), o produto terá um modo **Descobrir** com explicações curtas e cientificamente revisadas: *por que a gente sente fome?*, *o que o corpo faz quando sente frio?*. É aqui que entram os conteúdos de fisiologia de Processos Biológicos.

### Escopo do MVP (semestre 2026.2)

| Item | MVP |
|---|---|
| **6 sensações** | fome · frio · calor · dor · cansaço · coceira (V2, seguindo o guia do Grupo 5; na V1 eram sede e enjoo no lugar de cansaço e coceira) |
| **8 regiões do corpo** | cabeça · garganta · peito · barriga · braços · mãos · pernas · pés |
| **Escala de 3 níveis** | pouco · médio · muito, codificada **ao mesmo tempo** por cor, número de bolinhas (●○○ / ●●○ / ●●●), tamanho e áudio, para não depender só da cor |
| **Saída** | tela-resumo com frase em texto + áudio, para mostrar ao adulto |
| **Modo Descobrir** | 1 explicação curta por sensação (6 no total) |

*A lista de sensações e regiões é a proposta inicial; a escolha final será validada pela curadoria científica e pela instituição parceira.*

### Requisitos de acessibilidade (das diretrizes do BioDesign Inclusivo)

- **Previsibilidade:** sempre as mesmas 3 etapas, indicador de progresso fixo, botões sempre no mesmo lugar.
- **Carga sensorial controlada:** sem flashes, transições lentas, som desligável, botão de pausa, fundo Areia em vez de branco puro.
- **Comunicação múltipla:** toda instrução em pictograma + áudio + texto curto.
- **Sem pressão:** sem cronômetro, pontuação, *game over* ou resposta "errada".
- **Autonomia:** alvos de toque grandes (mínimo de 48 px), repetir áudio a qualquer momento, funciona por toque, mouse e teclado.
- **Privacidade:** sem login, sem anúncios, sem chat e **nenhum dado da criança salvo ou enviado**. Tudo roda no próprio aparelho.

### Tecnologias

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Modelagem e animação 3D | **Blender** | Gratuito e de código aberto, domínio da turma de MA3D; permite rig simples e animações curtas (respirar, apontar, tremer de frio) |
| Formato 3D | **glTF / GLB** (com compressão Draco) | Padrão aberto da web, leve para tablets. Cada região do corpo é uma malha com nome próprio (`regiao_barriga`), o que facilita a detecção do toque |
| Renderização web | **Three.js** | Biblioteca 3D mais usada na web, com muita documentação; detecção de toque por *raycasting* nas malhas das regiões |
| Interface | **HTML, CSS e JavaScript** com **Vite** | Sem framework pesado: menos coisa para aprender e depurar no semestre; Vite dá servidor local rápido e build otimizado |
| Conteúdo | **Arquivos JSON** (`sensacoes.json`, `regioes.json`) | Textos, áudios e pictogramas ficam fora do código: a equipe de Processos Biológicos edita o conteúdo sem mexer na programação |
| Áudio | Narração **gravada pela equipe** (MP3/OGG) | Voz humana, calma e consistente; funciona sem internet. Leitura por voz sintetizada do navegador fica como alternativa |
| Pictogramas | **ARASAAC** + ícones próprios | Linguagem visual que muitas crianças já conhecem das pranchas de comunicação |
| Uso offline | **PWA** (Progressive Web App) | Pode ser instalada no tablet da escola e usada sem internet, como pede o pacote de entrega |
| Publicação | **GitHub Pages** | Gratuito, integrado a este repositório, publica a cada atualização |
| Qualidade | **Lighthouse** e **axe DevTools** | Testes automáticos de acessibilidade e desempenho, somados aos testes cruzados com outros grupos |

### Viabilidade no semestre

- **Escopo fechado:** um único boneco, 8 regiões, 6 sensações e 3 níveis. Combinações ficam para depois.
- **Sem backend:** sem servidor, banco de dados ou login. Isso reduz o risco técnico e atende à diretriz de privacidade.
- **Divisão clara:** MA3D cuida do boneco, das animações e da integração; Processos Biológicos cuida do conteúdo, da linguagem, do glossário e da validação. Os dois lados se encontram nos arquivos JSON.
- **Plano por checkpoint:**
  - **Checkpoint 2 (V1):** boneco com as 8 regiões clicáveis, fluxo completo com áudio (na V2: o que sinto → onde → quanto → cartão).
  - **V2:** ajustes dos testes, modo Descobrir completo, versão offline (PWA) e guia pedagógico.

---

## 3. Identidade visual

Arquivos em [`assets/identidade/`](assets/identidade/). Guia completo em [`docs/identidade-visual.md`](docs/identidade-visual.md).

### Logo

| Principal | Negativo | Símbolo |
|---|---|---|
| <img src="assets/identidade/biosense-logo.svg" width="260" alt="Logo principal"> | <img src="assets/identidade/biosense-logo-negativo.svg" width="260" alt="Logo em versão negativa sobre fundo escuro"> | <img src="assets/identidade/biosense-simbolo.svg" width="90" alt="Símbolo do boneco"> |

**Conceito:** um boneco simples e acolhedor, com um ponto na barriga — o lugar onde *algo é sentido*. Dele saem três ondas que crescem em tamanho e mudam de cor: são os **três níveis da escala** (pouco, médio, muito). O logo já mostra o que o produto faz: onde sinto, e quanto.

### Paleta de cores

<img src="assets/identidade/biosense-paleta.svg" alt="Paleta de cores do BioSense" width="100%">

| Cor | HEX | Uso | Contraste |
|---|---|---|---|
| Azul Calma | `#2E4A8C` | Cor primária, títulos, botões | 7,7:1 sobre Areia (AAA) |
| Lavanda | `#6C5FB5` | Destaques, foco, links (conversa com o roxo do BioDesign Inclusivo) | 4,8:1 sobre Areia (AA) |
| Sálvia | `#5E9C82` | Ilustração e apoio, **não usar em textos pequenos** | 2,9:1 |
| Tinta | `#1F2A44` | Texto principal | 12,9:1 sobre Areia (AAA) |
| Areia | `#F7F3EC` | Fundo: reduz o brilho do branco puro | — |
| Pouco | `#8CC7A6` | Escala, nível 1 · ●○○ | Texto Tinta sobre ela: 7,4:1 |
| Médio | `#F0BE5E` | Escala, nível 2 · ●●○ | Texto Tinta sobre ela: 8,3:1 |
| Muito | `#D9694F` | Escala, nível 3 · ●●● | Texto Tinta sobre ela: 4,1:1 (texto grande) |

**Por que essas cores:** tons suaves e pouco saturados para não sobrecarregar a visão; contraste de texto dentro das recomendações WCAG; e a escala de intensidade **nunca depende só da cor** (sempre acompanhada de bolinhas e áudio), o que inclui crianças com daltonismo.

### Tipografia

| Uso | Fonte | Por quê |
|---|---|---|
| Títulos e logo | **[Lexend](https://fonts.google.com/specimen/Lexend)** (SemiBold) | Criada para melhorar a fluência de leitura, com letras abertas e espaçadas |
| Textos e interface | **[Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible)** (Regular e Bold) | Criada pelo Braille Institute para baixa visão: letras parecidas (I, l, 1 / O, 0) são bem diferentes entre si |

Ambas são gratuitas (SIL Open Font License) e funcionam offline. Regras: frases curtas, texto mínimo de 18 px na interface infantil, alinhamento à esquerda, nada de texto todo em maiúsculas para as crianças.

---

## 4. Pitch inicial

> Quando uma criança autista ou com dificuldade de linguagem sente dor, fome ou coceira, nem sempre ela consegue perceber isso com clareza, e mais difícil ainda é dizer *onde* e *quanto*. No Brasil, são 2,4 milhões de pessoas com diagnóstico de autismo, cerca de 1,1 milhão delas até 14 anos, e mais de 918 mil estudantes com TEA nas escolas. O **BioSense** é um boneco 3D que a criança gira e toca para contar o que sente em três passos simples: **onde**, **o quê** e **quanto**. No fim, o boneco "fala" a frase completa para o adulto. Ao mesmo tempo, a criança aprende sobre o próprio corpo com explicações revisadas cientificamente. Gratuito, sem login, sem coleta de dados e funcionando até sem internet, o BioSense será doado à instituição parceira e transforma uma pergunta difícil — *"o que você está sentindo?"* — em uma conversa possível.

### Diferencial perante as opções existentes

| Opção existente | Limitação | O que o BioSense faz diferente |
|---|---|---|
| **Escalas de dor com rostos** (ex.: Wong-Baker) | Medem *quanto* dói, mas não *onde* nem *o quê*; dependem de interpretar expressões faciais, o que pode ser difícil para crianças autistas | Junta onde + o quê + quanto num único fluxo, sem depender de expressões faciais |
| **Mapas do corpo em papel** | Estáticos, 2D, sem áudio e sem retorno | Boneco 3D que gira, acende a região tocada e fala o resultado |
| **Apps de comunicação alternativa (CAA)** | Pranchas genéricas com centenas de símbolos; sensações do corpo ficam "escondidas" em categorias | Feito só para sensações do corpo: poucas opções, sempre na mesma ordem, carga cognitiva baixa |
| **Apps educativos de anatomia** | Ensinam nomes de órgãos, mas não ligam o corpo ao que *eu* sinto; costumam ter pontuação, tempo e anúncios | Une aprendizagem do corpo e comunicação do que se sente, sem pontuação, tempo ou anúncios |

**Em uma frase:** o BioSense é desenhado desde o início para a interocepção, com acessibilidade como requisito, conteúdo validado cientificamente e testado com a instituição que vai usá-lo.

---

## 5. Equipe

| Integrante | RA | Papel principal | GitHub |
|---|---|---|---|
| Jessica Caporal | 2026215297 | Curadoria científica e bases de dados | 
| Lara Falcão | 2026201130 | Conteúdo, linguagem e glossário | 
| Fernanda Gouveia | 2026201367 | Acessibilidade e testes | 
| Yan Dias | 2025112818 | Modelagem 3D e animação | 
| João Rossoni | 2025112836 | Desenvolvimento, integração e identidade visual | [@joaorossoni1-eng](https://github.com/joaorossoni1-eng) |

> Cada integrante completa a própria linha (nome completo, RA e usuário do GitHub) com a própria conta. Essa edição já conta como a sua contribuição registrada no histórico.

**Docentes:** Prof.ª Dra. Raphaela Pascarelli (Processos Biológicos) · Prof. Hercules Ramos (Modelagem e Animação 3D | Inteligência Artificial)

Como cada integrante contribui no repositório: [`docs/como-contribuir.md`](docs/como-contribuir.md).

---

## 6. Organização do repositório

```
biosense/
├── index.html                   ← página do app
├── src/
│   ├── js/
│   │   ├── main.js              ← fluxo o que sinto → onde → quanto → cartão e modo Descobrir
│   │   ├── frases.js            ← lógica pura do cartão (testada)
│   │   ├── boneco.js            ← cena 3D, boneco, regiões tocáveis, carregamento do GLB
│   │   ├── voz.js               ← áudio: arquivo gravado ou voz do navegador
│   │   └── icones.js            ← pictogramas, bolinhas da escala e mini-boneco
│   └── css/estilo.css           ← tokens da identidade visual e layout
├── public/
│   ├── conteudo/                ← sensacoes.json, regioes.json, escala.json (editáveis)
│   ├── modelos/                 ← boneco-menino.glb e boneco-menina.glb (Blender); boneco-provisorio-* (V1, referência)
│   ├── audio/                   ← narrações gravadas (V2)
│   ├── fontes/  icones/         ← fontes offline e ícones do app
│   ├── manifest.webmanifest     ← PWA
│   └── sw.js                    ← modo offline
├── assets/identidade/           ← logo, símbolo e paleta
├── docs/
│   ├── grupo5/                  ← 6 entregas de Biomedicina: ficha, storyboard, glossário, falas, referências, 3D, acessibilidade, pacote p/ Tecnologia, revisão V1, módulo Meu corpo
│   ├── entrega/                 ← guia pedagógico, manual, ficha técnica, registro da evolução
│   ├── testes/                  ← roteiro e relatório dos testes cruzados
│   ├── apresentacao/            ← roteiro do pitch e do vídeo final
│   ├── prints/                  ← capturas do protótipo
│   ├── identidade-visual.md     ← guia da marca
│   ├── modelo-blender.md        ← como exportar o boneco do Blender
│   ├── roteiro-video.md         ← roteiro do vídeo de demonstração
│   └── como-contribuir.md       ← fluxo de commits da equipe
├── tests/                       ← testes automáticos (npm test)
├── tools/blender/               ← script que modela os bonecos + arquivos .blend editáveis
└── .github/workflows/deploy.yml ← testes + publicação no GitHub Pages
```

### Próximos passos

- [x] Protótipo funcional com fluxo completo, publicado e offline
- [x] V2 com os retornos do guia do Grupo 5
- [x] Testes automáticos e publicação contínua
- [x] Vídeo de demonstração
- [x] Pacote de entrega e entrega mínima do grupo (rascunhos)
- [ ] Revisão científica dos textos pela Prof.ª Raphaela
- [ ] Visita à instituição parceira: validar pictogramas, linguagem e escala com os profissionais
- [x] Bonecos modelados no Blender (`public/modelos/boneco-menino.glb` e `boneco-menina.glb`)
- [ ] Ajustes pós-visita e apresentação no BioDesign Day (07 e 08/12)

---

<sub>BioSense · FMU Tech Inovação 2026.2 · BioDesign Inclusivo | Compartilhe Docência Level Up · Centro Universitário FMU</sub>
