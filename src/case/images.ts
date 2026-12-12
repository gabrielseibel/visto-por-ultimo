// Manifesto das imagens do jogo. Cada imagem vive em public/img/<id>.jpg.
// Enquanto o arquivo não existe, o jogo mostra um placeholder com a descrição.
export interface ImageSpec {
  id: string;
  ratio: string; // proporção pedida ao Nano Banana
  size: string; // tamanho final sugerido em px
  desc: string; // descrição curta (usada no placeholder)
  uso: string; // onde aparece no jogo
  prompt: string; // prompt para o Nano Banana (em inglês, rende melhor)
  ref?: string[]; // imagens de referência para manter os personagens iguais
}

const PHONE_STYLE =
  'Shot on a mid-range Android smartphone, natural imperfect framing, slight noise, realistic colors, candid, not staged, no text, no watermark, no logos.';
const OLD_PHOTO =
  'Looks like a real amateur family photo from the 2010s printed and rescanned: faded colors, soft focus, light grain, no text, no watermark.';

export const IMAGES: ImageSpec[] = [
  {
    id: 'ref_lena',
    ratio: '16:9',
    size: 'só referência (não entra no jogo)',
    desc: 'Folha de referência da Lena',
    uso: 'Gerar primeiro. Use como imagem de referência em todas as imagens com a Lena.',
    prompt:
      'Character reference sheet of the same young woman shown in 4 views on a plain light gray background: front close-up, three-quarter view, side profile, full body. Helena "Lena" Kessler, 22 years old, Brazilian from the south of Brazil with German and Italian ancestry, fair skin with light freckles, shoulder-length wavy dark-brown hair often tucked behind one ear, brown eyes, thin silver hoop earrings, slim build, 1.65 m. Outfit: olive green utility jacket over a white t-shirt, dark jeans, worn white sneakers, a camera strap across the chest. Natural, no makeup look. Photorealistic, soft studio light, no text.',
  },
  {
    id: 'lena_retrato',
    ratio: '1:1',
    size: '800x800',
    desc: 'Lena sorrindo, retrato de perfil',
    uso: 'Foto de perfil no Zapp e no Retrato, notícia do desaparecimento e cartaz.',
    ref: ['ref_lena'],
    prompt: `Casual portrait of Lena (the woman from the reference image), 22, smiling slightly at the camera, outdoors at golden hour by a river in a small town in southern Brazil, camera strap on her shoulder, shallow depth of field. ${PHONE_STYLE}`,
  },
  {
    id: 'wallpaper_ipe',
    ratio: '9:16',
    size: '1080x1920',
    desc: 'Lena adolescente e a avó Irma debaixo de um ipê-amarelo florido',
    uso: 'Papel de parede da tela de bloqueio (puzzle do PIN).',
    ref: ['ref_lena'],
    prompt: `Vertical photo of a 14-year-old girl who will grow up to be Lena (same face shape, dark wavy hair, freckles) hugging her grandmother Irma, a cheerful 77-year-old woman with short white hair, glasses and a blue apron, standing under a huge blooming yellow ipê tree (Handroanthus) in front of a simple wooden farmhouse in rural Santa Catarina, Brazil, September, fallen yellow flowers on the grass. Leave empty sky in the top third for the phone clock. ${OLD_PHOTO}`,
  },
  {
    id: 'sitio_vo',
    ratio: '4:3',
    size: '1200x900',
    desc: 'O sítio da avó em 2011: casa de madeira, ipê-amarelo e a avó na varanda',
    uso: 'Galeria (álbum Vó Irma) e post do Retrato. A versão da Nuvem revela as coordenadas.',
    prompt: `Old family photo of a small light-blue wooden farmhouse with a red tin roof and a wooden porch in the hills of western Santa Catarina, Brazil. A large blooming yellow ipê tree beside the house, an elderly woman with white hair (grandma Irma) waving from the porch, a dirt road, a wooden fence, araucaria pine trees on the hill behind, a few cows in the distance. ${OLD_PHOTO}`,
  },
  {
    id: 'festa_selfie',
    ratio: '3:4',
    size: '900x1200',
    desc: 'Selfie da Lena com a Júlia na Festa do Rio, à noite',
    uso: 'Galeria, 13/03 às 21:03 (primeira foto da festa).',
    ref: ['ref_lena', 'julia_retrato'],
    prompt: `Night selfie of two friends at a small-town street festival in southern Brazil: Lena (from the reference) and her best friend Júlia (curly auburn hair, round glasses, denim jacket), both laughing, string lights and food stalls blurred behind them, flash slightly harsh. ${PHONE_STYLE}`,
  },
  {
    id: 'julia_retrato',
    ratio: '1:1',
    size: '800x800',
    desc: 'Júlia, melhor amiga da Lena',
    uso: 'Avatar da Júlia no Zapp e nas conversas da mesa.',
    prompt: `Portrait of Júlia Prates, 22, Brazilian, curly auburn shoulder-length hair, round tortoiseshell glasses, freckles, denim jacket, warm friendly expression, sitting at a café table, daylight. ${PHONE_STYLE}`,
  },
  {
    id: 'festa_palco',
    ratio: '4:3',
    size: '1200x900',
    desc: 'Palco da Festa do Rio na praça, com a igreja ao fundo',
    uso: 'Galeria, 13/03 às 21:20.',
    prompt: `Wide night photo of an outdoor festival stage in the main square of a small town in western Santa Catarina, Brazil: a band playing under colorful stage lights, a crowd in front, a tall white Catholic church tower lit behind the stage, string lights over the square. Banners have no readable text. ${PHONE_STYLE}`,
  },
  {
    id: 'festa_multidao',
    ratio: '4:3',
    size: '1200x900',
    desc: 'Barracas de comida e multidão na festa',
    uso: 'Galeria, 13/03 às 21:41.',
    prompt: `Night photo of a crowded small-town festival in southern Brazil: food stalls selling pastel and grilled meat, families, smoke from grills, string lights, a river embankment in the background. No readable text anywhere. ${PHONE_STYLE}`,
  },
  {
    id: 'cam_borrada',
    ratio: '4:3',
    size: '1200x900',
    desc: 'Foto noturna muito tremida atrás do palco: três vultos e uma picape branca',
    uso: 'Câmera, última foto (22:40). Vai para o laboratório; a placa é desenhada pelo jogo por cima.',
    prompt:
      'Very blurry, shaky night photo taken in a hurry from behind festival stage scaffolding: three male silhouettes standing close together in dim orange light, one seems to hand something to another, the rear of a white pickup truck on the right side of the frame (license plate area visible but completely unreadable), heavy motion blur, strong noise, partially covered by a dark out-of-focus metal bar in the foreground. Realistic smartphone night photo, no text, no watermark.',
  },
  {
    id: 'nuvem_envelope',
    ratio: '4:3',
    size: '1200x900',
    desc: 'A mesma cena nítida: Rogério entrega um envelope ao Sandro; um homem de colete observa',
    uso: 'Galeria > Nuvem (só com Wi-Fi). Prova-chave do dossiê.',
    ref: ['rogerio_cheque'],
    prompt:
      'Sharp night photo taken from behind festival stage scaffolding in a small Brazilian town: a well-dressed man in his 50s with gray temples, light-blue dress shirt and dark blazer (Rogério, from the reference) handing a thick yellow paper envelope to a stocky man in his 40s wearing a dark baseball cap and a gray work jacket (Sandro), while a third man in an orange high-visibility construction vest watches with arms crossed. Behind them the rear of a white pickup truck (plate not readable). Orange work lights, cables on the ground. Candid, tense, realistic smartphone photo, no text, no logos, no watermark.',
  },
  {
    id: 'loteamento',
    ratio: '4:3',
    size: '1200x900',
    desc: 'Loteamento Esperança: só fundações de concreto e mato alto',
    uso: 'Post da Lena no Retrato ("Cadê as 48 casas?").',
    prompt: `Daytime photo of an abandoned housing development on the edge of a small town in southern Brazil: rows of bare concrete house foundations with rusty rebar sticking out, tall weeds, puddles, a faded construction site sign with no readable text, gray sky. ${PHONE_STYLE}`,
  },
  {
    id: 'ponte_velha',
    ratio: '4:5',
    size: '1080x1350',
    desc: 'A Ponte Velha sobre o rio, ao pôr do sol',
    uso: 'Post da Lena no Retrato e ficha do mapa.',
    prompt: `Photo of an old narrow concrete bridge with rusty iron railings crossing a wide brown river at sunset in rural western Santa Catarina, Brazil, a dirt road continuing into green hills and araucaria trees on the other side. Beautiful but melancholic. ${PHONE_STYLE}`,
  },
  {
    id: 'rio_cheio',
    ratio: '4:5',
    size: '1080x1350',
    desc: 'O rio cheio passando pela cidade',
    uso: 'Post da Lena no Retrato.',
    prompt: `Photo of a swollen muddy river flowing fast past the backyards of a small town in southern Brazil after heavy rain, flooded trees, a church tower in the distance, overcast. ${PHONE_STYLE}`,
  },
  {
    id: 'mae_lena',
    ratio: '4:5',
    size: '1080x1350',
    desc: 'Lena e a mãe, Dona Marli, tomando chimarrão na cozinha',
    uso: 'Galeria (álbum Família) e avatar da Mãe.',
    ref: ['ref_lena'],
    prompt: `Warm photo of Lena (from the reference) and her mother Marli, 52, short dyed reddish hair, kind tired eyes, cardigan, sitting together at a simple kitchen table in a southern Brazilian home sharing chimarrão (gourd with metal straw), wood stove in the background, afternoon light. ${PHONE_STYLE}`,
  },
  {
    id: 'diego_retrato',
    ratio: '1:1',
    size: '800x800',
    desc: 'Diego, ex-namorado, mecânico',
    uso: 'Avatar do Diego e perfil público dele.',
    prompt: `Portrait of Diego Bortolini, 25, Brazilian mechanic, short dark hair, light beard, grease on his hands, navy work overalls tied at the waist, standing in a small auto repair shop, serious but not threatening. ${PHONE_STYLE}`,
  },
  {
    id: 'diego_story',
    ratio: '9:16',
    size: '1080x1920',
    desc: 'Story do Diego: posto de combustível de beira de estrada à noite, caminhões',
    uso: 'Perfil público do Diego (álibi). O horário e o local aparecem por cima, desenhados pelo jogo.',
    prompt: `Vertical night photo at a roadside truck stop gas station in southern Brazil: parked trucks, bright canopy lights, three young men laughing next to a pickup with energy drinks, wet asphalt reflections. Leave the top and bottom area uncluttered. ${PHONE_STYLE}`,
  },
  {
    id: 'caio_retrato',
    ratio: '1:1',
    size: '800x800',
    desc: 'Caio, irmão da Lena, 19 anos',
    uso: 'Avatar do Caio.',
    ref: ['ref_lena'],
    prompt: `Portrait of Caio, 19, Lena's younger brother (similar dark wavy hair and freckles), hoodie, headphones around his neck, worried expression, in his bedroom at night lit by a monitor. ${PHONE_STYLE}`,
  },
  {
    id: 'marta_retrato',
    ratio: '1:1',
    size: '800x800',
    desc: 'Marta Cerutti, jornalista investigativa',
    uso: 'Avatar da Marta e página de autora do Oeste Agora.',
    prompt:
      'Professional but natural portrait of Marta Cerutti, 48, Brazilian investigative journalist, short gray-streaked black hair, reading glasses on her head, black turtleneck, in a small newsroom with stacks of paper, confident direct look. Realistic editorial photo, no text, no logos.',
  },
  {
    id: 'rogerio_cheque',
    ratio: '16:9',
    size: '1600x900',
    desc: 'Rogério Vanz segurando um cheque gigante em evento oficial',
    uso: 'Notícia do Instituto Renascer e referência para a foto do envelope.',
    prompt:
      'Local newspaper photo of a ceremony in a small-town hall in southern Brazil: a well-dressed man in his 50s with gray temples, dark blazer and light-blue shirt (Rogério Vanz) smiling and holding an oversized blank presentation check next to a construction company representative in an orange vest; flags, folding chairs, a few families clapping. The check and banners have no readable text. Realistic press photo, no watermark.',
  },
  {
    id: 'churrasco_cunhados',
    ratio: '4:3',
    size: '1200x900',
    desc: 'Coluna social: o delegado e o cunhado Rogério num churrasco',
    uso: 'Notícia que revela que o delegado é cunhado do Rogério.',
    ref: ['rogerio_cheque'],
    prompt:
      'Social column photo at a backyard barbecue (churrasco) in southern Brazil: Rogério (from the reference, gray temples, polo shirt) with his arm around a heavyset man in his late 50s with a thick mustache and a police badge clipped to his belt (delegado Otávio Brandt), both raising glasses of beer and laughing, skewers of meat on a brick grill behind them. Realistic, slightly overexposed flash photo, no text.',
  },
  {
    id: 'enchente',
    ratio: '16:9',
    size: '1600x900',
    desc: 'A enchente de dois anos atrás: ruas alagadas e casas atingidas',
    uso: 'Enciclopédia da cidade e notícias.',
    prompt:
      'Aerial-ish press photo of a flooded small town in western Santa Catarina, Brazil: brown water covering streets up to windows, rooftops of modest houses, a church tower, people on a rescue boat, overcast sky. Realistic documentary photo, no text, no watermark.',
  },
  {
    id: 'irma_obituario',
    ratio: '1:1',
    size: '600x600',
    desc: 'Irma Kessler, foto antiga em preto e branco',
    uso: 'Obituário no jornal local (puzzle do PIN).',
    prompt:
      'Black and white portrait of an elderly woman, Irma Kessler, about 75, short white hair, glasses, gentle smile, simple blouse with a small brooch, photographed for a small-town newspaper, slight halftone print texture, no text.',
  },
  {
    id: 'cafe_rodoviaria',
    ratio: '4:3',
    size: '1200x900',
    desc: 'O café da rodoviária, com o trilho do trem e a torre da igreja ao fundo',
    uso: 'Guia de lugares (avaliações) no buscador.',
    prompt: `Photo of a modest café next to a small-town bus station in southern Brazil: plastic tables outside, a glass display with pão de queijo, a freight railway track just behind a low fence, a white church tower visible a few blocks away, afternoon light. No readable signs. ${PHONE_STYLE}`,
  },
  {
    id: 'lena_faculdade',
    ratio: '4:5',
    size: '1080x1350',
    desc: 'Lena com a câmera na faculdade',
    uso: 'Galeria (álbum Faculdade) e post do Retrato.',
    ref: ['ref_lena'],
    prompt: `Lena (from the reference) on a university campus in southern Brazil, holding a mirrorless camera with a 50mm lens, checking a shot on the screen, backpack, other students blurred behind, overcast daylight. ${PHONE_STYLE}`,
  },
  {
    id: 'contrato_foto',
    ratio: '3:4',
    size: '900x1200',
    desc: 'Foto de um contrato impresso sobre a mesa, com assinatura',
    uso: 'Cofre da Calculadora+. O texto importante aparece transcrito pelo jogo.',
    prompt:
      'Top-down smartphone photo of a printed multi-page contract lying on a wooden desk, a blue ballpoint signature at the bottom of the page, a paper clip, a cup of coffee at the edge, the printed text is small and completely blurred and unreadable, harsh desk lamp light. No watermark.',
  },
];

export const imageById = Object.fromEntries(IMAGES.map((i) => [i.id, i]));
