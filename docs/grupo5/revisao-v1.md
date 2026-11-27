# Teste e revisão da V1 — Grupo 5 · BioSense

Registro da conferência de **conteúdo** e **usabilidade** da primeira versão (V1), das correções feitas na V2 e da aprovação final com os docentes.

## 1. O que foi conferido na V1

| Área | O que foi verificado | Resultado na V1 |
|---|---|---|
| Sequência | Ordem das perguntas | Começava por "Onde?"; o guia pede "O que sinto?" primeiro |
| Sensações | Lista do MVP | Tinha sede e enjoo; o guia sugere cansaço e coceira |
| Respostas | Liberdade de resposta | Não havia "não sei" nem "não quero responder" |
| Cartão | Uma ou mais sensações | Só uma sensação por vez |
| Conteúdo científico | Textos do modo Descobrir | Quase todos explicavam por "nervos levam ao cérebro" (mecanismo único) |
| Inclusão | Aparência do boneco | Só menino e menina, um tom de pele |
| Limites de uso | Aviso para adultos | Dizia "não faz diagnóstico", sem citar triagem e avaliação de dor |
| Boneco 3D | Aparência | Formas simples, pouco humanas; depois menino/menina gerados em código |
| Som | Navegadores | Sem som no Microsoft Edge |

## 2. Correções feitas (V2)

| Problema | Correção | Registro |
|---|---|---|
| Ordem do fluxo | O que sinto? → Onde? → Quanto? | D10 |
| Lista de sensações | Fome, frio, calor, dor, cansaço, coceira | D11 |
| Sem liberdade de resposta | "Não sei" e "Não quero responder" em todas as etapas | D12 |
| Uma sensação por vez | Até 4 sensações no cartão | D13 |
| Boneco pouco inclusivo | 4 tons de pele | D14 |
| Sem cartão para levar | Cartão imprimível | D15 |
| Mecanismo único | "Como o corpo sente?" + textos com mecanismos diferentes | D16 |
| Aviso incompleto | "Não usar para diagnóstico, triagem ou avaliação de dor sem mediação" | D17 |
| Sem som no Edge | Voz instalada preferida + botão "Testar som" | D19 |
| Boneco provisório | Modelos do Blender | D21 |

Detalhes de cada decisão: [`../entrega/registro-evolucao.md`](../entrega/registro-evolucao.md).

## 3. Conferência da V2 (27/11)

| Verificação | Resultado |
|---|---|
| 25 testes automáticos (`npm test`) | ✅ 25/25 |
| Fluxo completo no navegador (computador e celular) | ✅ |
| Toque nas 8 regiões (menino e menina) | ✅ |
| Critérios de aceite A1–A19 ([`pacote-tecnologia.md`](pacote-tecnologia.md)) | ✅ 16 de 19; pendentes A13, A17 e A18 |
| Testes cruzados com outros grupos | ⏳ Registrar em [`../testes/relatorio-de-testes.md`](../testes/relatorio-de-testes.md) |

## 4. Pendências para a versão final

- [ ] Revisão dos textos científicos pela Prof.ª Raphaela (A13)
- [ ] Validação de pictogramas, linguagem e escala com os profissionais da instituição (A18)
- [ ] Teste nos aparelhos da instituição (A17)
- [ ] Respostas às dúvidas da ficha científica (regiões das costas, sensações agradáveis)

## 5. Aprovação da versão final

| Responsável | Papel | Decisão | Data | Assinatura |
|---|---|---|---|---|
| Prof.ª Dra. Raphaela Pascarelli | Validação científica | ☐ Aprovado ☐ Aprovado com ajustes ☐ Reprovado | | |
| Prof. Hercules Ramos | Validação técnica | ☐ Aprovado ☐ Aprovado com ajustes ☐ Reprovado | | |
| Profissional da instituição parceira | Validação pedagógica e de acessibilidade | ☐ Aprovado ☐ Aprovado com ajustes ☐ Reprovado | | |

Observações dos avaliadores:

&nbsp;
