// Gera variantes responsivas (AVIF + WebP) das imagens da landing /minha-casa-minha-vida
// e a imagem Open Graph (JPG 1200x630). Originais em assets-src/mcmv/.
// Uso: node scripts/optimize-mcmv-images.mjs
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const sharp = createRequire(import.meta.url)('sharp');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const srcDir = path.join(root, 'assets-src/mcmv');
const outDir = path.join(root, 'public/img/mcmv');
const WIDTHS = [360, 768, 1200];

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};

for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith('.png')).sort()) {
  const name = file.replace(/\.png$/, '');
  const img = sharp(path.join(srcDir, file));
  const meta = await img.metadata();
  // Nunca amplia: só gera larguras menores ou iguais à do original
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.length) widths.push(meta.width);
  const largest = widths[widths.length - 1];
  const height = Math.round((meta.height / meta.width) * largest);
  manifest[name] = { width: largest, height, widths };
  for (const w of widths) {
    const base = sharp(path.join(srcDir, file)).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 50, effort: 6 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    await base.clone().webp({ quality: 78, effort: 6 }).toFile(path.join(outDir, `${name}-${w}.webp`));
  }
  console.log(name, `${meta.width}x${meta.height}`, '->', widths.join('/'));
}

fs.writeFileSync(
  path.join(root, 'src/data/mcmvImages.ts'),
  '// Gerado por scripts/optimize-mcmv-images.mjs. Não editar à mão.\n' +
    `export const MCMV_IMAGES = ${JSON.stringify(manifest, null, 2)} as const;\n\n` +
    'export type McmvImageName = keyof typeof MCMV_IMAGES;\n'
);

// Open Graph 1200x630 (JPG: o WhatsApp não exibe prévia de WebP/AVIF de forma confiável)
const ogDir = path.join(root, 'public/og');
fs.mkdirSync(ogDir, { recursive: true });
await sharp(path.join(srcDir, 'familia-novo-lar.png'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(ogDir, 'og-mcmv-programa.jpg'));
console.log('OG ok');
