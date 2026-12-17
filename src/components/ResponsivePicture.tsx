import { MCMV_IMAGES } from '../data/mcmvImages';

type ImageMeta = { readonly width: number; readonly height: number; readonly widths: readonly number[] };

interface ResponsivePictureProps {
  /** Nome base do arquivo (sem largura nem extensão) */
  name: string;
  /** Texto alternativo descritivo. Use "" para imagem decorativa. */
  alt: string;
  /** Atributo sizes: largura que a imagem ocupa no layout */
  sizes: string;
  /** Imagem candidata ao LCP: carrega sem lazy e com prioridade alta */
  priority?: boolean;
  className?: string;
  /** Manifesto gerado pelo script de otimização (padrão: imagens da landing /minha-casa-minha-vida) */
  manifest?: Readonly<Record<string, ImageMeta>>;
  /** Pasta em /img onde ficam as variantes (padrão: mcmv) */
  folder?: string;
}

/**
 * <picture> com AVIF + fallback WebP, srcset 360/768/1200 (nunca ampliado),
 * width/height declarados (evita CLS). Variantes geradas por scripts/optimize-*-images.mjs.
 */
export default function ResponsivePicture({
  name,
  alt,
  sizes,
  priority = false,
  className,
  manifest = MCMV_IMAGES,
  folder = 'mcmv',
}: ResponsivePictureProps) {
  const meta = manifest[name];
  if (!meta) return null;
  const widths = meta.widths;
  const set = (ext: 'avif' | 'webp') => widths.map((w) => `/img/${folder}/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallbackWidth = widths.includes(768) ? 768 : widths[widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/img/${folder}/${name}-${fallbackWidth}.webp`}
        width={meta.width}
        height={meta.height}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className={className}
      />
    </picture>
  );
}
