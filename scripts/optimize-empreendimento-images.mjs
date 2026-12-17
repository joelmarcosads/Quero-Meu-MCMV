// Otimiza as imagens de uma landing de empreendimento (reutilizável).
// Uso: node scripts/optimize-empreendimento-images.mjs <pasta-em-assets-src>
// Lê assets-src/<pasta>/config.json e as imagens (jpg, png, webp) da pasta; gera em
// public/img/<slug>/ as variantes AVIF + WebP (nunca amplia), o manifesto TypeScript
// e a imagem Open Graph 1200x630 (JPG). Roda antes do deploy; nada é processado em runtime.
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const sharp = createRequire(import.meta.url)('sharp');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const folder = process.argv[2];
if (!folder) {
  console.error('Uso: node scripts/optimize-empreendimento-images.mjs <pasta-em-assets-src>');
  process.exit(1);
}
const srcDir = path.join(root, 'assets-src', folder);
const cfg = JSON.parse(fs.readFileSync(path.join(srcDir, 'config.json'), 'utf8'));
const outDir = path.join(root, 'public/img', cfg.slug);
fs.mkdirSync(outDir, { recursive: true });

const WIDTHS = cfg.widths || [360, 768, 1200];
const manifest = {};

async function emit(name, input) {
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.length) widths.push(meta.width);
  const largest = widths[widths.length - 1];
  manifest[name] = { width: largest, height: Math.round((meta.height / meta.width) * largest), widths };
  for (const w of widths) {
    const base = sharp(input).resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 50, effort: 6 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    await base.clone().webp({ quality: 78, effort: 6 }).toFile(path.join(outDir, `${name}-${w}.webp`));
  }
  console.log(name.padEnd(26), `${meta.width}x${meta.height}`, '->', widths.join('/'));
}

const files = fs.readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
for (const f of files) await emit(f.replace(/\.[^.]+$/, ''), path.join(srcDir, f));

// Recortes derivados (ex.: versão paisagem da fachada para a primeira dobra)
for (const d of cfg.derived || []) {
  const src = path.join(srcDir, d.from);
  const m = await sharp(src).metadata();
  const h = Math.round((m.width * d.ratio[1]) / d.ratio[0]);
  const top = d.position === 'bottom' ? m.height - h : d.position === 'top' ? 0 : Math.round((m.height - h) / 2);
  const buf = await sharp(src).extract({ left: 0, top, width: m.width, height: h }).toBuffer();
  await emit(d.name, buf);
}

fs.writeFileSync(
  path.join(root, cfg.manifestFile),
  `// Gerado por scripts/optimize-empreendimento-images.mjs (${folder}). Não editar à mão.\n` +
    `export const ${cfg.exportName} = ${JSON.stringify(manifest, null, 2)} as const;\n\n` +
    `export type ${cfg.exportName}Name = keyof typeof ${cfg.exportName};\n`
);

if (cfg.og) {
  const src = path.join(srcDir, cfg.og.from);
  const m = await sharp(src).metadata();
  const h = Math.round((m.width * 630) / 1200);
  const top = cfg.og.position === 'bottom' ? m.height - h : Math.round((m.height - h) / 2);
  const ogPath = path.join(root, 'public', cfg.og.file);
  fs.mkdirSync(path.dirname(ogPath), { recursive: true });
  await sharp(src)
    .extract({ left: 0, top, width: m.width, height: h })
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(ogPath);
  console.log('OG ok ->', cfg.og.file);
}
