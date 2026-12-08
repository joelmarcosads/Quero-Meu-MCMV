/**
 * SeoHead — componente SEO compartilhado
 *
 * Injeta via react-helmet-async os sinais avançados que toda página precisa:
 *   • meta author (E-E-A-T / LLMO / AIO)
 *   • meta robots (controle técnico de indexação)
 *   • og:image:width / og:image:height (Social SEO)
 *   • geo.region / geo.placename / geo.position / ICBM (SEO Local / VSO)
 *   • twitter:card (Social SEO)
 *
 * Uso mínimo (páginas informativas):
 *   <SeoHead ogImage="https://queromeumcmv.com.br/og.webp" />
 *
 * Uso completo (landing pages de empreendimento):
 *   <SeoHead
 *     ogImage="https://queromeumcmv.com.br/og/nome.jpg"
 *     lat={-22.8842} lng={-43.1038}
 *     placename="Niterói"
 *   />
 */

import { Helmet } from 'react-helmet-async';

interface SeoHeadProps {
  /** URL absoluta da imagem Open Graph (mínimo 1200×630 recomendado) */
  ogImage: string;
  /** Largura da imagem OG em pixels. Padrão: 1200 */
  ogImageWidth?: number;
  /** Altura da imagem OG em pixels. Padrão: 630 */
  ogImageHeight?: number;
  /** Latitude decimal do empreendimento ou cidade (opcional) */
  lat?: number;
  /** Longitude decimal do empreendimento ou cidade (opcional) */
  lng?: number;
  /** Nome do município para geo.placename. Padrão: "Itaboraí" */
  placename?: string;
  /** Região para geo.region. Padrão: "BR-RJ" */
  geoRegion?: string;
  /** Sobrescreve o author. Padrão: "Market Local Digital" */
  author?: string;
  /** Sobrescreve a diretiva robots. Padrão: "index, follow, max-image-preview:large" */
  robots?: string;
}

export default function SeoHead({
  ogImage,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  lat,
  lng,
  placename = 'Itaboraí',
  geoRegion = 'BR-RJ',
  author = 'Market Local Digital',
  robots = 'index, follow, max-image-preview:large',
}: SeoHeadProps) {
  const hasGeo = lat !== undefined && lng !== undefined;

  return (
    <Helmet>
      {/* E-E-A-T / LLMO / AIO */}
      <meta name="author" content={author} />

      {/* Controle técnico de indexação */}
      <meta name="robots" content={robots} />

      {/* Social SEO — dimensões OG */}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content={String(ogImageWidth)} />
      <meta property="og:image:height" content={String(ogImageHeight)} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={ogImage} />

      {/* SEO Local + VSO (apenas quando coordenadas fornecidas) */}
      {hasGeo && (
        <>
          <meta name="geo.region" content={geoRegion} />
          <meta name="geo.placename" content={placename} />
          <meta name="geo.position" content={`${lat};${lng}`} />
          <meta name="ICBM" content={`${lat}, ${lng}`} />
        </>
      )}
    </Helmet>
  );
}
