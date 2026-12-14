# Kinesiología Palermo — Centro de Rehabilitación

Sitio web de una sola página (one-page) para un centro de kinesiología en Palermo, CABA.
Todo el texto está en español rioplatense, el diseño es responsive y el HTML se
**prerenderiza en el build** para que Google y las redes sociales reciban el contenido
completo sin ejecutar JavaScript.

## Cómo verlo

> **No abras `index.html` con doble clic.** Es la plantilla de Vite (carga `/src/main.jsx`
> y JSX, que el navegador no entiende): sólo vas a ver el link «Saltar al contenido».
> El sitio hay que servirlo con Vite.

1. **Lo más rápido: doble clic en `demo.html`** (en la raíz del proyecto). Es el sitio
   completo en un solo archivo con el CSS y el JS incrustados (~400 kB): se abre sin
   servidor, sin Node y sin instalar nada. Sólo necesita internet para las fotos y el mapa.
2. **Windows, con hot reload:** doble clic en **`iniciar-demo.bat`**. Instala las
   dependencias si faltan, levanta el dev server y abre `http://localhost:5173` solo.
3. **Terminal:** `npm run dev` y entrar a `http://localhost:5173`.
4. **Build de producción:** `npm run build` y después `npm run preview`
   (`http://localhost:4173`).

`demo.html` es un artefacto del build (está en `.gitignore`) y se regenera en cada
`npm run build` o con `npm run standalone`. La versión "oficial" queda en
`dist/kinesiologia-palermo.html`; `demo.html` es una copia de conveniencia para poder
abrirlo con doble clic sin entrar a `dist/`.

## Stack

| Pieza | Versión | Para qué |
| --- | --- | --- |
| React | 19 | UI (hidrata sobre el HTML prerenderizado) |
| Vite | 8 | dev server + build (Rolldown) |
| Tailwind CSS | 4 (`@tailwindcss/vite`) | estilos, tokens en CSS (`@theme`) |
| lucide-react | 1 | íconos SVG tree-shakeables |
| `react-dom/server` | — | `renderToString` en el build (SSR propio, sin framework) |

Los íconos de marca (WhatsApp, Instagram) van como SVG inline propios
(`WhatsAppIcon.jsx`, `InstagramIcon.jsx`) porque lucide v1 ya no los incluye.

No hay Next/Astro/React Router: es una página, así que el prerender son 40 líneas propias
(`scripts/prerender.mjs`). Resultado: HTML estático, hidratación normal de React en el cliente.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # desarrollo en http://localhost:5173
npm run build      # build + prerender + robots.txt + sitemap.xml -> dist/
npm run preview    # servir dist/ en http://localhost:4173
npm run check      # checklist automático de SEO sobre dist/
npm run standalone # regenera dist/kinesiologia-palermo.html (un solo archivo)
```

`npm run build` ejecuta en orden:

1. `vite build` → `dist/` (HTML/CSS/JS con hash).
2. `vite build --ssr scripts/entry-server.jsx --outDir .ssr` → bundle de servidor.
3. `node scripts/prerender.mjs` → inyecta el HTML + JSON-LD en `dist/index.html`,
   escribe `robots.txt` y `sitemap.xml`, y borra `.ssr/`.
4. `node scripts/standalone.mjs` → arma `dist/kinesiologia-palermo.html`, el sitio
   completo en un archivo (CSS y JS incrustados) para abrir con doble clic.

## Editar el contenido

**Todo el contenido vive en `src/data/site.js`.** No hace falta tocar componentes para
cambiar textos, precios, teléfono, horarios, fotos u obras sociales:

- `site.whatsapp.numero` → cambia el número de **todos** los links `wa.me` del sitio.
- `site.seo.titulo` / `descripcion` / `ogImagen` → `<title>`, meta description, Open Graph,
  Twitter card y JSON-LD (se inyectan en el build desde acá).
- `site.direccion` → dirección visible, mapa embebido y `PostalAddress` + `GeoCoordinates`.
- `site.horarios` → texto visible y `openingHoursSpecification`.
- `site.servicios`, `site.equipo`, `site.faqs`, `site.opiniones` → secciones completas
  (las FAQ alimentan el schema `FAQPage`).
- `site.imagenes` → IDs de Unsplash + `alt` en español.

Después de editar, `npm run build` y listo.

## Estructura

```
index.html                 plantilla con los marcadores <!--seo:start--> y <!--app-html-->
src/
  data/site.js             única fuente de verdad del contenido
  lib/whatsapp.js          waLink() -> https://wa.me/<numero>?text=<mensaje>
  lib/images.js            URLs y srcset de Unsplash (WebP/AVIF automático)
  lib/seo.js               JSON-LD (@graph), bloque <head>, robots.txt, sitemap.xml
  lib/useReveal.js         IntersectionObserver para las animaciones
  components/              Navbar, Hero, Servicios, Proceso, Equipo, ObrasSociales,
                           Opiniones, Faq, Contacto, Footer, WhatsAppFab + primitivos
  index.css                tokens @theme, clases .btn/.card/.chip y animaciones
scripts/
  entry-server.jsx         renderToString(<App />)
  prerender.mjs            inyección del HTML y archivos de rastreo
  validate.mjs             npm run check
public/                    favicon.svg, site.webmanifest
```

## SEO

- HTML completo en el origen (sin "div vacío"): funciona con JS desactivado.
- `<title>`, meta description, canonical, Open Graph (1200×630) y Twitter card.
- JSON-LD con `@graph`: `Physiotherapy`/`MedicalBusiness`/`LocalBusiness` (NAP, geo,
  horarios, servicios, profesionales, `aggregateRating`, reseñas) + `WebSite` + `FAQPage`.
- Un solo `<h1>` con la keyword principal (`Kinesiología en Palermo`) y jerarquía de `<h2>`.
- `robots.txt` y `sitemap.xml` generados desde `site.url`.
- Imágenes con `srcset`/`sizes`, `width`/`height` explícitos y `alt` descriptivo
  (el hero con `fetchPriority="high"`).

## Accesibilidad y performance

- Contraste AA en botones y textos sobre fondo oscuro (el CTA verde usa `#0e7a6c` en lugar
  del `#25D366` de marca, que no alcanza 4.5:1 con texto blanco).
- Skip link, `aria-expanded` en el menú y en el acordeón, `aria-label` en el botón flotante.
- `prefers-reduced-motion`: desactiva revelados, pulso y transiciones.
- Las animaciones `.reveal` sólo se aplican si el `<html>` tiene la clase `js`; si la
  hidratación falla, un `setTimeout` de 4 s quita la clase y el contenido queda visible.
- Sin librerías de animación ni íconos por CDN; únicos requests externos: Google Fonts,
  Unsplash y el iframe del mapa (`loading="lazy"`).

## Deploy

Cualquier hosting estático (Vercel, Netlify, Cloudflare Pages, S3, nginx):

- Build command: `npm run build`
- Output directory: `dist`

Recordá actualizar `site.url` con el dominio real antes de publicar: canonical, sitemap,
JSON-LD y Open Graph salen de ahí.
