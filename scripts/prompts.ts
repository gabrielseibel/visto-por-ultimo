// Gera docs/IMAGENS.md a partir do manifesto de imagens (src/case/images.ts).
// Uso: npm run prompts
import { writeFileSync, mkdirSync } from 'node:fs';
import { IMAGES } from '../src/case/images';

const ingame = IMAGES.filter((i) => i.id !== 'ref_lena');
const lines: string[] = [];
lines.push('# Imagens do Visto por Último · prompts para o Nano Banana', '');
lines.push(
  `O jogo usa ${ingame.length} imagens, mais 1 folha de referência da Lena que não entra no jogo. Enquanto uma imagem não existe, o jogo mostra um quadro com a descrição no lugar dela, então dá para jogar desde já e ir trocando aos poucos.`,
  '',
);
lines.push('## Como gerar', '');
lines.push(
  '1. **Comece pela `ref_lena`** (folha de referência). Ela garante que a Lena tenha o mesmo rosto em todas as fotos.',
  '2. Nas imagens marcadas com **Referência**, anexe a imagem indicada no Nano Banana e comece o pedido com: *"Use the person in the attached image as Lena."* (ou o nome do personagem da referência).',
  '3. Peça sempre a **proporção** indicada. Se o app não tiver o seletor, escreva no fim do prompt: *"Aspect ratio 4:3"*.',
  '4. **Sem texto nas imagens.** Placas, horários, documentos e legendas são desenhados pelo jogo por cima. Se a imagem vier com letras legíveis, peça: *"remove all text and logos"*.',
  '5. As fotos devem parecer **tiradas com celular**, não de banco de imagens. Se vier "bonita demais", peça: *"make it look like a casual, slightly imperfect smartphone photo"*.',
  '6. A ordem sugerida: `ref_lena` → `lena_retrato` → `julia_retrato` → `rogerio_cheque` → o resto. Assim as referências já existem quando forem pedidas.',
  '',
);
lines.push('## Como entregar', '');
lines.push(
  '- Salve cada imagem como **JPG**, com o nome exato da coluna *Arquivo* (tudo minúsculo).',
  '- Reduza para o tamanho sugerido e comprima (qualidade 80, idealmente abaixo de 300 KB). O [Squoosh](https://squoosh.app) faz isso no navegador.',
  '- Coloque os arquivos na pasta **`public/img/`** do repositório e faça o commit (ou me mande os arquivos que eu coloco e publico).',
  '- Não precisa mexer em código: o jogo procura `img/<arquivo>.jpg` e troca o quadro pela foto sozinho.',
  '',
);
lines.push('## Lista', '');
lines.push('| # | Arquivo | Proporção | Tamanho final | Referência | Onde aparece |', '| --- | --- | --- | --- | --- | --- |');
IMAGES.forEach((im, i) => {
  const file = im.id === 'ref_lena' ? '`ref_lena.jpg` (não vai para o jogo)' : `\`${im.id}.jpg\``;
  lines.push(`| ${i} | ${file} | ${im.ratio} | ${im.size} | ${im.ref?.map((r) => '`' + r + '`').join(', ') ?? '—'} | ${im.uso} |`);
});
lines.push('', '## Prompts', '');
IMAGES.forEach((im, i) => {
  lines.push(`### ${i}. ${im.id}`, '');
  lines.push(`- [ ] **${im.desc}**`);
  lines.push(`- Proporção: **${im.ratio}** · tamanho final: ${im.size}`);
  if (im.ref) lines.push(`- Anexar como referência: ${im.ref.map((r) => '`' + r + '`').join(', ')}`);
  lines.push(`- Uso no jogo: ${im.uso}`, '');
  lines.push('```text', im.prompt, '```', '');
});
mkdirSync('docs', { recursive: true });
writeFileSync('docs/IMAGENS.md', lines.join('\n'));
console.log(`docs/IMAGENS.md gerado com ${IMAGES.length} imagens.`);
