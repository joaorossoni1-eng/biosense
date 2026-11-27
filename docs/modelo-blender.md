# Bonecos 3D no Blender (MA3D)

Os bonecos do app são **modelos do Blender** exportados em glTF binário:

- `public/modelos/boneco-menino.glb` (~25 mil triângulos)
- `public/modelos/boneco-menina.glb` (~27 mil triângulos)

Eles foram modelados no **Blender 5.3** pelo script [`tools/blender/modelar_bonecos.py`](../tools/blender/modelar_bonecos.py). Os arquivos editáveis estão em `tools/blender/boneco-menino.blend` e `boneco-menina.blend`.

O app carrega cada GLB automaticamente. Se um arquivo faltar ou não abrir, o app usa o boneco de reserva gerado em código (`src/js/boneco.js`), sem travar.

## Como editar

**Caminho 1 — editar no Blender (modelagem livre):**
1. Abra `tools/blender/boneco-menino.blend` (ou `menina`).
2. Edite à vontade, **mantendo as regras abaixo**: nomes dos objetos e materiais.
3. Exporte como explicado em "Exportação" e salve por cima do `.glb` em `public/modelos/`.

**Caminho 2 — mudar o script (proporções, cores, cabelo):**
```bash
pip install bpy            # Blender como módulo Python (ou use: blender -b -P ...)
python tools/blender/modelar_bonecos.py            # gera os dois
python tools/blender/modelar_bonecos.py -- menina  # só um
```
O script recria os `.glb` e os `.blend` e mostra o total de triângulos.

> Atenção: se rodar o script depois de editar o `.blend` à mão, a edição manual é sobrescrita. Escolha um dos dois caminhos.

## Regras do modelo

1. **Cada região é um objeto (ou um vazio com filhos)** com exatamente estes nomes:

   | Objeto no Blender | Região |
   |---|---|
   | `regiao_cabeca` | Cabeça (olhos, boca e cabelo como filhos) |
   | `regiao_garganta` | Garganta / pescoço |
   | `regiao_peito` | Peito |
   | `regiao_barriga` | Barriga |
   | `regiao_bracos` | Os dois braços (mangas incluídas) |
   | `regiao_maos` | As duas mãos |
   | `regiao_pernas` | As duas pernas (bermuda ou saia incluída) |
   | `regiao_pes` | Os dois pés (tênis) |

   Objetos dentro de uma região (filhos) contam como parte dela.

   ⚠️ **Não use uma malha única com armature (esqueleto).** O toque funciona por objeto: se o corpo for uma peça só, o app não sabe qual região a criança tocou. Se quiserem animar, deixem cada região como peça separada, com parent em ossos, ou animem os objetos diretamente.

2. **Detalhes que não mudam de cor** (olhos, brilho dos olhos, cabelo, boca, sobrancelhas, bochechas, laço): filhos da região, com nome começando por `fixo_` (ex.: `fixo_olho_esq`, `fixo_cabelo`). Assim só a pele e a roupa acendem quando a criança toca.

3. **Material:** cores lisas (Principled BSDF), roughness alto (~0,7), sem metal e sem textura brilhante. Cada peça tem sua cor (pele, camiseta, bermuda/saia, tênis); o app pinta a região tocada e depois volta à cor original. **Evite verde, amarelo, coral e lavanda nas roupas**: são as cores da escala e da seleção.

4. **Tom de pele:** o material da pele se chama `pele`. O app troca a cor dele pelos 4 tons do seletor.

5. **Posição:** de pé, de frente para a vista frontal do Blender (tecla `1` do teclado numérico, ou seja, olhando para −Y), pés em Z = 0. O app ajusta a altura e põe os pés no chão sozinho. Aplique escala e rotação (`Ctrl+A → All Transforms`) antes de exportar.

6. **Leve:** até ~30 mil triângulos no total. Use *Decimate* se precisar.

7. **Animações (opcional):** ações curtas e lentas (respirar, tremer de frio devagar). Nada brusco ou piscante.

## Exportação

`File → Export → glTF 2.0 (.glb)`

- Format: **glTF Binary (.glb)**
- Include: **Selected Objects** desmarcado (exporta a cena)
- Transform: **+Y Up** marcado
- Geometry: **Apply Modifiers** marcado
- Compression: **desmarcado** ⚠️ — o app não tem o decodificador Draco. Com compressão, o modelo não abre e o app volta para o boneco de reserva.
- Salve como `public/modelos/boneco-menino.glb` ou `public/modelos/boneco-menina.glb`

## Conferindo

1. Rode `npm run dev`, abra o navegador e veja o console (F12). Ao escolher o boneco, deve aparecer `[BioSense] modelo boneco-menino.glb carregado` (ou `menina`). Se faltar alguma região, o console avisa qual.
2. Toque em cada uma das 8 regiões no passo "Onde?" e confira se o nome certo acende no painel.
3. Troque os 4 tons de pele: braços, pernas, rosto e mãos devem mudar.
4. Rode `npm test` antes de enviar.

## Arquivos de referência

`public/modelos/boneco-provisorio-menino.glb` e `boneco-provisorio-menina.glb` são os bonecos da V1 (gerados em código), guardados como referência de proporção.
