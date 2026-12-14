/**
 * Inyecta el HTML renderizado en el servidor dentro de dist/index.html y
 * genera robots.txt + sitemap.xml a partir de src/data/site.js.
 *
 * Uso:  npm run build  (build:client -> build:server -> prerender)
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildHeadTags, buildRobots, buildSitemap } from '../src/lib/seo.js'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(raiz, 'dist')
const entradaSSR = path.join(raiz, '.ssr', 'entry-server.js')

const { render } = await import(pathToFileURL(entradaSSR).href)

const plantilla = await readFile(path.join(dist, 'index.html'), 'utf8')
const appHtml = render()
const headTags = buildHeadTags()

// Se usa función como reemplazo para que `$&`, `$1`, etc. del HTML no se
// interpreten como patrones especiales de String.replace.
let html = plantilla.replace('<!--app-html-->', () => appHtml)

const seoInyectado = html.replace(
  /^[ \t]*<!--seo:start-->[\s\S]*?<!--seo:end-->/m,
  () => headTags,
)
if (seoInyectado === html) {
  throw new Error('No se encontró el bloque <!--seo:start-->...<!--seo:end--> en dist/index.html')
}
html = seoInyectado

if (html.includes('<!--app-html-->')) {
  throw new Error('No se pudo inyectar el HTML de la app (marcador <!--app-html--> sin reemplazar)')
}

await writeFile(path.join(dist, 'index.html'), html, 'utf8')
await writeFile(path.join(dist, 'robots.txt'), buildRobots(), 'utf8')
await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap(), 'utf8')
await rm(path.join(raiz, '.ssr'), { recursive: true, force: true })

const kb = (texto) => `${(Buffer.byteLength(texto, 'utf8') / 1024).toFixed(1)} kB`

console.log('✔ Prerender listo')
console.log(`  dist/index.html  ${kb(html)}`)
console.log(`  dist/robots.txt  generado`)
console.log(`  dist/sitemap.xml generado`)
console.log(`  HTML renderizado: ${kb(appHtml)} de contenido`)
