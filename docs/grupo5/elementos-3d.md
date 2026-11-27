# Lista de elementos 3D — BioSense

| Elemento | Situação V2 | Requisitos | Responsável |
|---|---|---|---|
| **Boneco menino** | ✅ Modelado no Blender (`public/modelos/boneco-menino.glb`, ~25 mil triângulos) | Proporções de criança, rosto amigável, roupas lisas | Yan (modelo final no Blender) |
| **Boneca menina** | ✅ Modelada no Blender (`boneco-menina.glb`, ~27 mil triângulos) | Idem; cabelo não pode cobrir o pescoço (região da garganta) | Yan |
| **Tons de pele (4)** | ✅ No app | `#F3D2B5`, `#E2AE85`, `#B97D52`, `#7A4B30`; no Blender, material da pele com nome contendo `pele` | Yan / João |
| **8 regiões tocáveis** | ✅ | Objetos separados: `regiao_cabeca`, `regiao_garganta`, `regiao_peito`, `regiao_barriga`, `regiao_bracos`, `regiao_maos`, `regiao_pernas`, `regiao_pes` | Yan |
| **Detalhes fixos** (olhos, sobrancelhas, boca, bochechas, cabelo, laço) | ✅ | Não mudam de cor ao selecionar; no Blender, nome começando com `fixo_` | Yan |
| **Destaque de região** | ✅ | Transição de cor lenta, sem flash; lavanda na seleção; cor do nível na escala | João |
| **Várias regiões coloridas** (cartão com mais de uma sensação) | ✅ | Cada região na cor do seu nível | João |
| **"Respiração" do boneco** | ✅ | Muito sutil; desligável no botão de movimento | João |
| **Giro** | ✅ | Só horizontal; arrastar ou botões de 90° | João |
| Animações por sensação (tremer de frio, coçar) | ⏳ Opcional | Lentas, curtas, desligáveis; nada brusco | Yan |
| Outras aparências (cabelos, óculos, cadeira de rodas) | ⏳ Após a escuta | Definir com a instituição | Equipe |

Regras de exportação: [`../modelo-blender.md`](../modelo-blender.md).
