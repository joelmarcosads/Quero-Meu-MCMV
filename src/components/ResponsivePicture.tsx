import { MCMV_IMAGES, type McmvImageName } from '../data/mcmvImages';

interface ResponsivePictureProps {
  /** Nome base do arquivo em /img/mcmv (sem largura nem extensão) */
  name: McmvImageName;
  /** Texto alternativo descritivo. Use "" para imagem decorativa. */
  alt: string;
  /** Atributo sizes: largura que a imagem ocupa no layout */
  sizes: string;
  /** Imagem candidata ao LCP: carrega sem lazy e com prioridade alta */
  priority?: boolean;
  className?: string;
}

/**
 * <picture> com AVIF + fallback WebP, srcset 360/768/1200 (nunca ampliado),
 * width/height declarados (evita CLS). Variantes geradas por scripts/optimize-mcmv-images.mjs.
 */
export default function ResponsivePicture({ name, alt, sizes, priority = false, className }: ResponsivePictureProps) {
  const meta = MCMV_IMAGES[name];
  const widths = meta.widths as readonly number[];
  const set = (ext: 'avif' | 'webp') => widths.map((w) => `/img/mcmv/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallbackWidth = widths.includes(768) ? 768 : widths[widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/img/mcmv/${name}-${fallbackWidth}.webp`}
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
