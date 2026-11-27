# Módulo "Meu corpo está mudando — entendendo a menstruação"

Módulo complementar do BioSense, proposto no **parecer técnico complementar** (item 5). Conteúdo editável em [`public/conteudo/meu-corpo.json`](../../public/conteudo/meu-corpo.json); código em `src/js/meu-corpo.js`.

## Para quem e como abrir

- **Público:** 9 a 15 anos. Meninas e adolescentes autistas e outras pessoas que menstruam. Linguagem direta, sem infantilizar e sem supor deficiência intelectual.
- **Fica desligado por padrão.** Um adulto liga em **Para adultos → "Mostrar 'Meu corpo está mudando'"**. Aparece então a aba **Meu corpo**.
- **Nada é salvo** e o módulo **não pede** para a pessoa contar experiências íntimas.
- Cada cena tem: título, texto curto, botão **Ouvir**, uma interação, **Voltar** e **Continuar**. Continuar nunca fica bloqueado: completar a atividade não é obrigatório.
- Feedback de erro sempre respeitoso: "Vamos tentar de outro jeito", sem som de erro e sem pontos.

## As 6 cenas

| Cena | Mensagem principal | Interação |
|---|---|---|
| 1. Meu corpo muda | A puberdade traz crescimento, mamas, pelos e, depois, a menstruação. Cada pessoa tem seu ritmo | Tocar em 4 cartões para ouvir |
| 2. O que é a menstruação | Não é machucado nem doença. O endométrio engrossa e, sem gravidez, parte dele sai com um pouco de sangue pela vagina; dura em geral 3 a 7 dias e, nos primeiros anos, pode ser irregular | Esquema anatômico (útero, ovários, endométrio, vagina) com 4 passos e partes que acendem ao tocar |
| 3. Como me preparar | Sinais (secreção branca ou transparente), saber onde fica o banheiro e quem ajuda; tipos de produto e preferências sensoriais (textura, tamanho, cheiro) | **Montar a bolsinha**: absorvente, calcinha reserva, saquinho; lenço opcional; bola e lápis "não vão" |
| 4. Como trocar o absorvente | Lavar as mãos → tirar o usado → embrulhar → **lixo, não no vaso** → colocar o novo → lavar as mãos | **Arrastar o absorvente até a calcinha** (ou tocar/Enter, para quem não arrasta) e **ordenar os 6 passos** |
| 5. O que posso sentir | Cólica, cansaço, mamas sensíveis, sensibilidade sensorial, mudanças de humor; nem todos sentem o mesmo; o que pode ajudar | Cartões separados em **No corpo** e **Nos sentimentos**; botão **"Contar uma cólica no BioSense"** abre o Contar já com *dor na barriga* |
| 6. Autonomia e segurança | "Posso pedir ajuda." "Meu corpo merece privacidade." "Posso dizer 'não' quando não quero que me toquem." Procurar profissional de saúde se a dor for muito forte, o sangramento muito intenso ou algo preocupar | **Escolher quem pode me ajudar** + aviso de quando procurar um profissional |

## Revisão científica (Prof.ª Raphaela)

Cada cena tem o campo `"revisado": false` no JSON; enquanto estiver `false`, a tela mostra "Texto em revisão científica". Pontos para conferir:

- [ ] Idade de início da puberdade ("entre os 8 e os 13 anos, mais ou menos") e duração da menstruação ("em geral de 3 a 7 dias")
- [ ] Explicação do endométrio e da eliminação "com um pouco de sangue" (sem assustar e sem minimizar)
- [ ] Frase "nos primeiros anos, ela pode não vir todo mês certinho"
- [ ] Lista do que pode ajudar na cólica (bolsa morna, descansar, água, avisar um adulto), sem citar remédio
- [ ] Texto do alerta de quando procurar um profissional
- [ ] Esquema anatômico: proporções e nomes

Testes automáticos (`tests/meu-corpo.test.js`) garantem: 6 cenas na ordem do parecer; "não é um machucado e não é uma doença"; 6 passos da troca com "lixo, não no vaso"; feedback "Vamos tentar de outro jeito"; separação corpo × sentimentos; alerta de profissional de saúde; ausência de palavras como "nojo", "sujeira" e "vergonha".

## Ainda falta

- **Personagem adolescente** (o parecer sugere um): pedido para a equipe de Modelagem 3D. Hoje o módulo usa ilustrações em traço simples.
- Validação com profissionais da instituição parceira e autorização dos responsáveis antes de testar com adolescentes.
- Narração gravada (hoje a voz é a do aparelho).

## Referências (do parecer)

7. Menstruation and Autism: a qualitative systematic review. 2025. PMID: 40438468. <https://pubmed.ncbi.nlm.nih.gov/40438468/>
8. Menstrual education programs for girls and young women with intellectual and developmental disabilities: a systematic review. 2024. PMID: 38863161. <https://pubmed.ncbi.nlm.nih.gov/38863161/>
9. Assessing the effectiveness of a comprehensive menstrual health education program for preadolescent girls with intellectual disability and high support needs in Japan. 2024. PMID: 36189770. <https://pubmed.ncbi.nlm.nih.gov/36189770/>

As revisões apontam necessidade de educação **antes** da primeira menstruação, atenção à sensibilidade sensorial, autonomia e apoio individual. Resultados com deficiência intelectual (apoio visual, bonecos, análise de tarefas) **não** devem ser generalizados a todas as adolescentes autistas.
