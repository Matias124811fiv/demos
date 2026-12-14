import { site } from '../data/site.js'
import { foto } from './images.js'

const esc = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** JSON-LD (@graph) generado 100% desde src/data/site.js. */
export function buildJsonLd(s = site) {
  const root = s.url.replace(/\/$/, '')
  const id = (frag) => `${root}/#${frag}`
  const tel = `+${s.whatsapp.numero}`

  const negocio = {
    '@type': ['Physiotherapy', 'MedicalBusiness', 'LocalBusiness'],
    '@id': id('negocio'),
    name: s.nombreCompleto,
    alternateName: s.nombre,
    description: s.seo.descripcion,
    url: `${root}/`,
    telephone: tel,
    email: s.email,
    image: [s.seo.ogImagen, foto(s.imagenes.hero.id, 1200)],
    logo: `${root}/favicon.svg`,
    priceRange: s.precioRango,
    currenciesAccepted: 'ARS',
    paymentAccepted: 'Efectivo, Tarjeta de débito, Tarjeta de crédito, Transferencia bancaria',
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.direccion.calle,
      addressLocality: s.direccion.barrio,
      addressRegion: s.direccion.provincia,
      postalCode: s.direccion.cp,
      addressCountry: s.direccion.pais,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: s.direccion.lat,
      longitude: s.direccion.lng,
    },
    hasMap: s.google.url,
    areaServed: [
      { '@type': 'City', name: 'Ciudad Autónoma de Buenos Aires' },
      { '@type': 'Place', name: 'Palermo' },
      { '@type': 'Place', name: 'Recoleta' },
      { '@type': 'Place', name: 'Belgrano' },
      { '@type': 'Place', name: 'Villa Crespo' },
    ],
    openingHoursSpecification: s.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.cierra,
    })),
    medicalSpecialty: ['Physiotherapy', 'Geriatric'],
    availableService: s.servicios.map((serv) => ({
      '@type': 'MedicalTherapy',
      name: serv.titulo,
      description: serv.desc,
      provider: { '@id': id('negocio') },
    })),
    employee: s.equipo.map((p) => ({
      '@type': 'Person',
      name: p.nombre,
      jobTitle: p.rol,
      identifier: p.matricula,
      image: foto(p.foto, 600, 600),
      worksFor: { '@id': id('negocio') },
    })),
    sameAs: [s.instagram.url, s.google.url],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: s.google.ratingValue,
      reviewCount: s.google.resenas,
      bestRating: 5,
      worstRating: 1,
    },
    review: s.opiniones.map((o) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: o.nombre },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: o.estrellas,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: o.texto,
    })),
  }

  const faq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    inLanguage: 'es-AR',
    mainEntity: s.faqs.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
    })),
  }

  const web = {
    '@type': 'WebSite',
    '@id': id('website'),
    url: `${root}/`,
    name: s.nombre,
    description: s.seo.descripcion,
    inLanguage: 'es-AR',
    publisher: { '@id': id('negocio') },
  }

  return { '@context': 'https://schema.org', '@graph': [negocio, web, faq] }
}

/** Bloque completo de <head> (title, meta, OG, twitter, canonical, JSON-LD). */
export function buildHeadTags(s = site) {
  const root = s.url.replace(/\/$/, '')
  const url = `${root}/`
  const t = esc(s.seo.titulo)
  const d = esc(s.seo.descripcion)
  const img = esc(s.seo.ogImagen)
  const imgAlt = esc(s.seo.ogImagenAlt)
  const jsonLd = JSON.stringify(buildJsonLd(s), null, 2)

  return `    <!-- Generado por scripts/prerender.mjs desde src/data/site.js -->
    <title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="${esc(s.nombre)}" />
    <meta name="geo.region" content="AR-C" />
    <meta name="geo.placename" content="${esc(`${s.direccion.barrio}, ${s.direccion.ciudad}`)}" />
    <meta name="geo.position" content="${s.direccion.lat};${s.direccion.lng}" />
    <meta name="ICBM" content="${s.direccion.lat}, ${s.direccion.lng}" />

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:site_name" content="${esc(s.nombre)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${imgAlt}" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${img}" />
    <meta name="twitter:image:alt" content="${imgAlt}" />

    <script type="application/ld+json">
${jsonLd}
    </script>`
}

export function buildRobots(s = site) {
  const root = s.url.replace(/\/$/, '')
  return `# robots.txt · ${s.nombre}
User-agent: *
Allow: /

Sitemap: ${root}/sitemap.xml
`
}

export function buildSitemap(s = site) {
  const root = s.url.replace(/\/$/, '')
  const hoy = new Date().toISOString().slice(0, 10)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${root}/</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
}
