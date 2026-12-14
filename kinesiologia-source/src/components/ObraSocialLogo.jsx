/**
 * Logos de obras sociales y prepagas: los archivos reales de cada marca, guardados
 * en `public/logos/`. Se muestran como <img> sobre las tarjetas blancas de la
 * sección (OSDE, OMINT e IOMA son azul oscuro y sobre el petróleo no se leerían).
 * Los nombres siguen presentes en el HTML por el texto oculto de cada tarjeta.
 *
 * Procedencia de los archivos:
 * - osde.png: wordmark oficial (Wikimedia Commons, "Osde medicina logo.png").
 * - swiss-medical.svg: logo institucional bajado del sitio de Swiss Medical.
 * - galeno.png: wordmark del sitio de Galeno (bundle de Next.js).
 * - medife.svg: logo del sitio de Medifé.
 * - omint.svg: isologo del sitio de OMINT.
 * - ioma.png: wordmark oficial de IOMA; venía en blanco (versión para fondo
 *   azul), así que se pintó con el teal #00829B de su degradé institucional
 *   para que se lea sobre blanco.
 *
 * Son marcas de terceros: si el sitio pasa a producción, conviene reemplazar los
 * archivos por los que entregue cada entidad y respetar su manual de marca.
 */

/** Nombre en site.js → archivo + medidas intrínsecas (evitan saltos de layout). */
const LOGOS = {
  OSDE: { src: '/logos/osde.png', ancho: 427, alto: 167 },
  'Swiss Medical': { src: '/logos/swiss-medical.svg', ancho: 166, alto: 56 },
  Galeno: { src: '/logos/galeno.png', ancho: 218, alto: 51 },
  Medifé: { src: '/logos/medife.svg', ancho: 100, alto: 37 },
  OMINT: { src: '/logos/omint.svg', ancho: 30, alto: 32 },
  IOMA: { src: '/logos/ioma.png', ancho: 490, alto: 188 },
}

/** Logo de la obra social; si no hay archivo, cae al nombre en texto. */
export default function ObraSocialLogo({ nombre, className = 'h-6 w-auto' }) {
  const logo = LOGOS[nombre]

  if (!logo) {
    return <span className="font-display text-sm font-semibold">{nombre}</span>
  }

  return (
    <img
      src={logo.src}
      alt=""
      width={logo.ancho}
      height={logo.alto}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={className}
    />
  )
}
