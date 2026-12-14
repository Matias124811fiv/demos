/**
 * Checklist automático del build.  npm run check
 * Verifica lo que rompe SEO si sale mal: H1 único, links de WhatsApp,
 * JSON-LD válido, metadatos, contenido prerenderizado y archivos de rastreo.
 */
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from '../src/data/site.js'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(raiz, 'dist')

const errores = []
const avisos = []
const ok = []

const check = (condicion, mensaje) => (condicion ? ok.push(mensaje) : errores.push(mensaje))

const html = await readFile(path.join(dist, 'index.html'), 'utf8')
const contar = (regex) => (html.match(regex) ?? []).length

/* --- Estructura y contenido --- */
check(contar(/<h1[\s>]/g) === 1, `Un solo <h1> (encontrados: ${contar(/<h1[\s>]/g)})`)
check(contar(/<h2[\s>]/g) >= 6, `Jerarquía de <h2> (${contar(/<h2[\s>]/g)} secciones)`)
check(html.includes('Kinesiología en Palermo'), 'El H1 con la palabra clave está en el HTML')
check(!html.includes('<!--app-html-->'), 'El marcador <!--app-html--> fue reemplazado')
check(!/<!--seo:start-->/.test(html), 'El bloque SEO fue inyectado desde site.js')
check(!/TODO:|lorem ipsum|\{\{|\}\}/i.test(html), 'No quedan placeholders (TODO:, lorem, {{...}})')

/* --- WhatsApp --- */
const waLinks = contar(new RegExp(`wa\\.me/${site.whatsapp.numero}`, 'g'))
check(waLinks >= 12, `Links de WhatsApp generados: ${waLinks}`)
check(
  !/wa\.me\/\d+\?(?!text=)/.test(html),
  'Todos los links de WhatsApp incluyen ?text= codificado',
)

/* --- SEO / metadatos --- */
const titulo = (html.match(/<title>([^<]+)<\/title>/) ?? [])[1] ?? ''
const descripcion = (html.match(/<meta name="description" content="([^"]+)"/) ?? [])[1] ?? ''
check(titulo === site.seo.titulo, `Title: "${titulo}" (${titulo.length} car.)`)
check(
  descripcion.length >= 110 && descripcion.length <= 165,
  `Meta description: ${descripcion.length} caracteres`,
)
check(html.includes('<link rel="canonical"'), 'Canonical presente')
check(html.includes('property="og:image"'), 'Open Graph con imagen')
check(html.includes('name="twitter:card"'), 'Twitter card presente')
check(html.includes('lang="es-AR"'), 'html lang="es-AR"')

/* --- JSON-LD --- */
const bloque = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) ?? [])[1]
let datos = null
try {
  datos = JSON.parse(bloque ?? '')
  ok.push('JSON-LD parsea correctamente')
} catch {
  errores.push('JSON-LD inválido o ausente')
}
if (datos) {
  const tipos = JSON.stringify(datos)
  check(tipos.includes('"Physiotherapy"'), 'Schema Physiotherapy/MedicalBusiness presente')
  check(tipos.includes('"FAQPage"'), 'Schema FAQPage presente')
  check(tipos.includes('"WebSite"'), 'Schema WebSite presente')
  check(tipos.includes('"es-AR"'), 'JSON-LD declara inLanguage es-AR')
  check(
    (datos['@graph']?.[2]?.mainEntity?.length ?? 0) === site.faqs.length,
    `FAQPage con las ${site.faqs.length} preguntas`,
  )
}

/* --- Archivos de rastreo --- */
for (const archivo of ['robots.txt', 'sitemap.xml', 'favicon.svg', 'site.webmanifest']) {
  try {
    await access(path.join(dist, archivo))
    ok.push(`dist/${archivo} existe`)
  } catch {
    errores.push(`Falta dist/${archivo}`)
  }
}

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => '')
check(sitemap.includes(`${site.url}/`), 'sitemap.xml apunta al dominio correcto')

/* --- Peso --- */
if (html.length > 400_000) avisos.push(`index.html pesa ${(html.length / 1024).toFixed(0)} kB`)

/* --- Reporte --- */
console.log(`\n  Revisión de dist/ — ${site.nombre}\n`)
ok.forEach((m) => console.log(`  ✔ ${m}`))
avisos.forEach((m) => console.log(`  ! ${m}`))
errores.forEach((m) => console.log(`  ✖ ${m}`))
console.log(
  `\n  ${ok.length} verificaciones OK, ${errores.length} error(es), ${avisos.length} aviso(s)\n`,
)

if (errores.length) process.exit(1)
