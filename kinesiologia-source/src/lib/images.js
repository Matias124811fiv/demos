const BASE = 'https://images.unsplash.com/'

/**
 * URL optimizada de Unsplash. `auto=format` entrega WebP/AVIF según el
 * navegador y `fit=crop` + `h` recorta a la proporción pedida.
 */
export function foto(id, ancho = 900, alto) {
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    q: '72',
    w: String(ancho),
  })
  if (alto) params.set('h', String(alto))
  return `${BASE}${id}?${params.toString()}`
}

/** srcset responsive para no bajar imágenes de 1200px en un celular. */
export function srcSet(id, anchos = [480, 720, 1080, 1440], alto) {
  return anchos.map((ancho) => `${foto(id, ancho, alto)} ${ancho}w`).join(', ')
}
