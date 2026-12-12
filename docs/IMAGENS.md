# Imagens do Visto por Último · prompts para o Nano Banana

O jogo usa 24 imagens, mais 1 folha de referência da Lena que não entra no jogo. Enquanto uma imagem não existe, o jogo mostra um quadro com a descrição no lugar dela, então dá para jogar desde já e ir trocando aos poucos.

## Como gerar

1. **Comece pela `ref_lena`** (folha de referência). Ela garante que a Lena tenha o mesmo rosto em todas as fotos.
2. Nas imagens marcadas com **Referência**, anexe a imagem indicada no Nano Banana e comece o pedido com: *"Use the person in the attached image as Lena."* (ou o nome do personagem da referência).
3. Peça sempre a **proporção** indicada. Se o app não tiver o seletor, escreva no fim do prompt: *"Aspect ratio 4:3"*.
4. **Sem texto nas imagens.** Placas, horários, documentos e legendas são desenhados pelo jogo por cima. Se a imagem vier com letras legíveis, peça: *"remove all text and logos"*.
5. As fotos devem parecer **tiradas com celular**, não de banco de imagens. Se vier "bonita demais", peça: *"make it look like a casual, slightly imperfect smartphone photo"*.
6. A ordem sugerida: `ref_lena` → `lena_retrato` → `julia_retrato` → `rogerio_cheque` → o resto. Assim as referências já existem quando forem pedidas.

## Como entregar

- Salve cada imagem como **JPG**, com o nome exato da coluna *Arquivo* (tudo minúsculo).
- Reduza para o tamanho sugerido e comprima (qualidade 80, idealmente abaixo de 300 KB). O [Squoosh](https://squoosh.app) faz isso no navegador.
- Coloque os arquivos na pasta **`public/img/`** do repositório e faça o commit (ou me mande os arquivos que eu coloco e publico).
- Não precisa mexer em código: o jogo procura `img/<arquivo>.jpg` e troca o quadro pela foto sozinho.

## Lista

| # | Arquivo | Proporção | Tamanho final | Referência | Onde aparece |
| --- | --- | --- | --- | --- | --- |
| 0 | `ref_lena.jpg` (não vai para o jogo) | 16:9 | só referência (não entra no jogo) | — | Gerar primeiro. Use como imagem de referência em todas as imagens com a Lena. |
| 1 | `lena_retrato.jpg` | 1:1 | 800x800 | `ref_lena` | Foto de perfil no Zapp e no Retrato, notícia do desaparecimento e cartaz. |
| 2 | `wallpaper_ipe.jpg` | 9:16 | 1080x1920 | `ref_lena` | Papel de parede da tela de bloqueio (puzzle do PIN). |
| 3 | `sitio_vo.jpg` | 4:3 | 1200x900 | — | Galeria (álbum Vó Irma) e post do Retrato. A versão da Nuvem revela as coordenadas. |
| 4 | `festa_selfie.jpg` | 3:4 | 900x1200 | `ref_lena`, `julia_retrato` | Galeria, 13/03 às 21:03 (primeira foto da festa). |
| 5 | `julia_retrato.jpg` | 1:1 | 800x800 | — | Avatar da Júlia no Zapp e nas conversas da mesa. |
| 6 | `festa_palco.jpg` | 4:3 | 1200x900 | — | Galeria, 13/03 às 21:20. |
| 7 | `festa_multidao.jpg` | 4:3 | 1200x900 | — | Galeria, 13/03 às 21:41. |
| 8 | `cam_borrada.jpg` | 4:3 | 1200x900 | — | Câmera, última foto (22:40). Vai para o laboratório; a placa é desenhada pelo jogo por cima. |
| 9 | `nuvem_envelope.jpg` | 4:3 | 1200x900 | `rogerio_cheque` | Galeria > Nuvem (só com Wi-Fi). Prova-chave do dossiê. |
| 10 | `loteamento.jpg` | 4:3 | 1200x900 | — | Post da Lena no Retrato ("Cadê as 48 casas?"). |
| 11 | `ponte_velha.jpg` | 4:5 | 1080x1350 | — | Post da Lena no Retrato e ficha do mapa. |
| 12 | `rio_cheio.jpg` | 4:5 | 1080x1350 | — | Post da Lena no Retrato. |
| 13 | `mae_lena.jpg` | 4:5 | 1080x1350 | `ref_lena` | Galeria (álbum Família) e avatar da Mãe. |
| 14 | `diego_retrato.jpg` | 1:1 | 800x800 | — | Avatar do Diego e perfil público dele. |
| 15 | `diego_story.jpg` | 9:16 | 1080x1920 | — | Perfil público do Diego (álibi). O horário e o local aparecem por cima, desenhados pelo jogo. |
| 16 | `caio_retrato.jpg` | 1:1 | 800x800 | `ref_lena` | Avatar do Caio. |
| 17 | `marta_retrato.jpg` | 1:1 | 800x800 | — | Avatar da Marta e página de autora do Oeste Agora. |
| 18 | `rogerio_cheque.jpg` | 16:9 | 1600x900 | — | Notícia do Instituto Renascer e referência para a foto do envelope. |
| 19 | `churrasco_cunhados.jpg` | 4:3 | 1200x900 | `rogerio_cheque` | Notícia que revela que o delegado é cunhado do Rogério. |
| 20 | `enchente.jpg` | 16:9 | 1600x900 | — | Enciclopédia da cidade e notícias. |
| 21 | `irma_obituario.jpg` | 1:1 | 600x600 | — | Obituário no jornal local (puzzle do PIN). |
| 22 | `cafe_rodoviaria.jpg` | 4:3 | 1200x900 | — | Guia de lugares (avaliações) no buscador. |
| 23 | `lena_faculdade.jpg` | 4:5 | 1080x1350 | `ref_lena` | Galeria (álbum Faculdade) e post do Retrato. |
| 24 | `contrato_foto.jpg` | 3:4 | 900x1200 | — | Cofre da Calculadora+. O texto importante aparece transcrito pelo jogo. |

## Prompts

### 0. ref_lena

- [ ] **Folha de referência da Lena**
- Proporção: **16:9** · tamanho final: só referência (não entra no jogo)
- Uso no jogo: Gerar primeiro. Use como imagem de referência em todas as imagens com a Lena.

```text
Character reference sheet of the same young woman shown in 4 views on a plain light gray background: front close-up, three-quarter view, side profile, full body. Helena "Lena" Kessler, 22 years old, Brazilian from the south of Brazil with German and Italian ancestry, fair skin with light freckles, shoulder-length wavy dark-brown hair often tucked behind one ear, brown eyes, thin silver hoop earrings, slim build, 1.65 m. Outfit: olive green utility jacket over a white t-shirt, dark jeans, worn white sneakers, a camera strap across the chest. Natural, no makeup look. Photorealistic, soft studio light, no text.
```

### 1. lena_retrato

- [ ] **Lena sorrindo, retrato de perfil**
- Proporção: **1:1** · tamanho final: 800x800
- Anexar como referência: `ref_lena`
- Uso no jogo: Foto de perfil no Zapp e no Retrato, notícia do desaparecimento e cartaz.

```text
Casual portrait of Lena (the woman from the reference image), 22, smiling slightly at the camera, outdoors at golden hour by a river in a small town in southern Brazil, camera strap on her shoulder, shallow depth of field. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 2. wallpaper_ipe

- [ ] **Lena adolescente e a avó Irma debaixo de um ipê-amarelo florido**
- Proporção: **9:16** · tamanho final: 1080x1920
- Anexar como referência: `ref_lena`
- Uso no jogo: Papel de parede da tela de bloqueio (puzzle do PIN).

```text
Vertical photo of a 14-year-old girl who will grow up to be Lena (same face shape, dark wavy hair, freckles) hugging her grandmother Irma, a cheerful 77-year-old woman with short white hair, glasses and a blue apron, standing under a huge blooming yellow ipê tree (Handroanthus) in front of a simple wooden farmhouse in rural Santa Catarina, Brazil, September, fallen yellow flowers on the grass. Leave empty sky in the top third for the phone clock. Looks like a real amateur family photo from the 2010s printed and rescanned: faded colors, soft focus, light grain, no text, no watermark.
```

### 3. sitio_vo

- [ ] **O sítio da avó em 2011: casa de madeira, ipê-amarelo e a avó na varanda**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Galeria (álbum Vó Irma) e post do Retrato. A versão da Nuvem revela as coordenadas.

```text
Old family photo of a small light-blue wooden farmhouse with a red tin roof and a wooden porch in the hills of western Santa Catarina, Brazil. A large blooming yellow ipê tree beside the house, an elderly woman with white hair (grandma Irma) waving from the porch, a dirt road, a wooden fence, araucaria pine trees on the hill behind, a few cows in the distance. Looks like a real amateur family photo from the 2010s printed and rescanned: faded colors, soft focus, light grain, no text, no watermark.
```

### 4. festa_selfie

- [ ] **Selfie da Lena com a Júlia na Festa do Rio, à noite**
- Proporção: **3:4** · tamanho final: 900x1200
- Anexar como referência: `ref_lena`, `julia_retrato`
- Uso no jogo: Galeria, 13/03 às 21:03 (primeira foto da festa).

```text
Night selfie of two friends at a small-town street festival in southern Brazil: Lena (from the reference) and her best friend Júlia (curly auburn hair, round glasses, denim jacket), both laughing, string lights and food stalls blurred behind them, flash slightly harsh. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 5. julia_retrato

- [ ] **Júlia, melhor amiga da Lena**
- Proporção: **1:1** · tamanho final: 800x800
- Uso no jogo: Avatar da Júlia no Zapp e nas conversas da mesa.

```text
Portrait of Júlia Prates, 22, Brazilian, curly auburn shoulder-length hair, round tortoiseshell glasses, freckles, denim jacket, warm friendly expression, sitting at a café table, daylight. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 6. festa_palco

- [ ] **Palco da Festa do Rio na praça, com a igreja ao fundo**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Galeria, 13/03 às 21:20.

```text
Wide night photo of an outdoor festival stage in the main square of a small town in western Santa Catarina, Brazil: a band playing under colorful stage lights, a crowd in front, a tall white Catholic church tower lit behind the stage, string lights over the square. Banners have no readable text. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 7. festa_multidao

- [ ] **Barracas de comida e multidão na festa**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Galeria, 13/03 às 21:41.

```text
Night photo of a crowded small-town festival in southern Brazil: food stalls selling pastel and grilled meat, families, smoke from grills, string lights, a river embankment in the background. No readable text anywhere. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 8. cam_borrada

- [ ] **Foto noturna muito tremida atrás do palco: três vultos e uma picape branca**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Câmera, última foto (22:40). Vai para o laboratório; a placa é desenhada pelo jogo por cima.

```text
Very blurry, shaky night photo taken in a hurry from behind festival stage scaffolding: three male silhouettes standing close together in dim orange light, one seems to hand something to another, the rear of a white pickup truck on the right side of the frame (license plate area visible but completely unreadable), heavy motion blur, strong noise, partially covered by a dark out-of-focus metal bar in the foreground. Realistic smartphone night photo, no text, no watermark.
```

### 9. nuvem_envelope

- [ ] **A mesma cena nítida: Rogério entrega um envelope ao Sandro; um homem de colete observa**
- Proporção: **4:3** · tamanho final: 1200x900
- Anexar como referência: `rogerio_cheque`
- Uso no jogo: Galeria > Nuvem (só com Wi-Fi). Prova-chave do dossiê.

```text
Sharp night photo taken from behind festival stage scaffolding in a small Brazilian town: a well-dressed man in his 50s with gray temples, light-blue dress shirt and dark blazer (Rogério, from the reference) handing a thick yellow paper envelope to a stocky man in his 40s wearing a dark baseball cap and a gray work jacket (Sandro), while a third man in an orange high-visibility construction vest watches with arms crossed. Behind them the rear of a white pickup truck (plate not readable). Orange work lights, cables on the ground. Candid, tense, realistic smartphone photo, no text, no logos, no watermark.
```

### 10. loteamento

- [ ] **Loteamento Esperança: só fundações de concreto e mato alto**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Post da Lena no Retrato ("Cadê as 48 casas?").

```text
Daytime photo of an abandoned housing development on the edge of a small town in southern Brazil: rows of bare concrete house foundations with rusty rebar sticking out, tall weeds, puddles, a faded construction site sign with no readable text, gray sky. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 11. ponte_velha

- [ ] **A Ponte Velha sobre o rio, ao pôr do sol**
- Proporção: **4:5** · tamanho final: 1080x1350
- Uso no jogo: Post da Lena no Retrato e ficha do mapa.

```text
Photo of an old narrow concrete bridge with rusty iron railings crossing a wide brown river at sunset in rural western Santa Catarina, Brazil, a dirt road continuing into green hills and araucaria trees on the other side. Beautiful but melancholic. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 12. rio_cheio

- [ ] **O rio cheio passando pela cidade**
- Proporção: **4:5** · tamanho final: 1080x1350
- Uso no jogo: Post da Lena no Retrato.

```text
Photo of a swollen muddy river flowing fast past the backyards of a small town in southern Brazil after heavy rain, flooded trees, a church tower in the distance, overcast. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 13. mae_lena

- [ ] **Lena e a mãe, Dona Marli, tomando chimarrão na cozinha**
- Proporção: **4:5** · tamanho final: 1080x1350
- Anexar como referência: `ref_lena`
- Uso no jogo: Galeria (álbum Família) e avatar da Mãe.

```text
Warm photo of Lena (from the reference) and her mother Marli, 52, short dyed reddish hair, kind tired eyes, cardigan, sitting together at a simple kitchen table in a southern Brazilian home sharing chimarrão (gourd with metal straw), wood stove in the background, afternoon light. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 14. diego_retrato

- [ ] **Diego, ex-namorado, mecânico**
- Proporção: **1:1** · tamanho final: 800x800
- Uso no jogo: Avatar do Diego e perfil público dele.

```text
Portrait of Diego Bortolini, 25, Brazilian mechanic, short dark hair, light beard, grease on his hands, navy work overalls tied at the waist, standing in a small auto repair shop, serious but not threatening. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 15. diego_story

- [ ] **Story do Diego: posto de combustível de beira de estrada à noite, caminhões**
- Proporção: **9:16** · tamanho final: 1080x1920
- Uso no jogo: Perfil público do Diego (álibi). O horário e o local aparecem por cima, desenhados pelo jogo.

```text
Vertical night photo at a roadside truck stop gas station in southern Brazil: parked trucks, bright canopy lights, three young men laughing next to a pickup with energy drinks, wet asphalt reflections. Leave the top and bottom area uncluttered. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 16. caio_retrato

- [ ] **Caio, irmão da Lena, 19 anos**
- Proporção: **1:1** · tamanho final: 800x800
- Anexar como referência: `ref_lena`
- Uso no jogo: Avatar do Caio.

```text
Portrait of Caio, 19, Lena's younger brother (similar dark wavy hair and freckles), hoodie, headphones around his neck, worried expression, in his bedroom at night lit by a monitor. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 17. marta_retrato

- [ ] **Marta Cerutti, jornalista investigativa**
- Proporção: **1:1** · tamanho final: 800x800
- Uso no jogo: Avatar da Marta e página de autora do Oeste Agora.

```text
Professional but natural portrait of Marta Cerutti, 48, Brazilian investigative journalist, short gray-streaked black hair, reading glasses on her head, black turtleneck, in a small newsroom with stacks of paper, confident direct look. Realistic editorial photo, no text, no logos.
```

### 18. rogerio_cheque

- [ ] **Rogério Vanz segurando um cheque gigante em evento oficial**
- Proporção: **16:9** · tamanho final: 1600x900
- Uso no jogo: Notícia do Instituto Renascer e referência para a foto do envelope.

```text
Local newspaper photo of a ceremony in a small-town hall in southern Brazil: a well-dressed man in his 50s with gray temples, dark blazer and light-blue shirt (Rogério Vanz) smiling and holding an oversized blank presentation check next to a construction company representative in an orange vest; flags, folding chairs, a few families clapping. The check and banners have no readable text. Realistic press photo, no watermark.
```

### 19. churrasco_cunhados

- [ ] **Coluna social: o delegado e o cunhado Rogério num churrasco**
- Proporção: **4:3** · tamanho final: 1200x900
- Anexar como referência: `rogerio_cheque`
- Uso no jogo: Notícia que revela que o delegado é cunhado do Rogério.

```text
Social column photo at a backyard barbecue (churrasco) in southern Brazil: Rogério (from the reference, gray temples, polo shirt) with his arm around a heavyset man in his late 50s with a thick mustache and a police badge clipped to his belt (delegado Otávio Brandt), both raising glasses of beer and laughing, skewers of meat on a brick grill behind them. Realistic, slightly overexposed flash photo, no text.
```

### 20. enchente

- [ ] **A enchente de dois anos atrás: ruas alagadas e casas atingidas**
- Proporção: **16:9** · tamanho final: 1600x900
- Uso no jogo: Enciclopédia da cidade e notícias.

```text
Aerial-ish press photo of a flooded small town in western Santa Catarina, Brazil: brown water covering streets up to windows, rooftops of modest houses, a church tower, people on a rescue boat, overcast sky. Realistic documentary photo, no text, no watermark.
```

### 21. irma_obituario

- [ ] **Irma Kessler, foto antiga em preto e branco**
- Proporção: **1:1** · tamanho final: 600x600
- Uso no jogo: Obituário no jornal local (puzzle do PIN).

```text
Black and white portrait of an elderly woman, Irma Kessler, about 75, short white hair, glasses, gentle smile, simple blouse with a small brooch, photographed for a small-town newspaper, slight halftone print texture, no text.
```

### 22. cafe_rodoviaria

- [ ] **O café da rodoviária, com o trilho do trem e a torre da igreja ao fundo**
- Proporção: **4:3** · tamanho final: 1200x900
- Uso no jogo: Guia de lugares (avaliações) no buscador.

```text
Photo of a modest café next to a small-town bus station in southern Brazil: plastic tables outside, a glass display with pão de queijo, a freight railway track just behind a low fence, a white church tower visible a few blocks away, afternoon light. No readable signs. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 23. lena_faculdade

- [ ] **Lena com a câmera na faculdade**
- Proporção: **4:5** · tamanho final: 1080x1350
- Anexar como referência: `ref_lena`
- Uso no jogo: Galeria (álbum Faculdade) e post do Retrato.

```text
Lena (from the reference) on a university campus in southern Brazil, holding a mirrorless camera with a 50mm lens, checking a shot on the screen, backpack, other students blurred behind, overcast daylight. Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.
```

### 24. contrato_foto

- [ ] **Foto de um contrato impresso sobre a mesa, com assinatura**
- Proporção: **3:4** · tamanho final: 900x1200
- Uso no jogo: Cofre da Calculadora+. O texto importante aparece transcrito pelo jogo.

```text
Top-down smartphone photo of a printed multi-page contract lying on a wooden desk, a blue ballpoint signature at the bottom of the page, a paper clip, a cup of coffee at the edge, the printed text is small and completely blurred and unreadable, harsh desk lamp light. No watermark.
```
