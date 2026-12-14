import { MapPin, Phone } from 'lucide-react'
import { site } from '../data/site.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import InstagramIcon from './InstagramIcon.jsx'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const navegacion = [
  { href: '#servicios', texto: 'Servicios' },
  { href: '#proceso', texto: 'Cómo trabajamos' },
  { href: '#equipo', texto: 'Equipo' },
  { href: '#obras-sociales', texto: 'Obras sociales' },
  { href: '#opiniones', texto: 'Opiniones' },
  { href: '#preguntas', texto: 'Preguntas frecuentes' },
  { href: '#contacto', texto: 'Contacto' },
]

const servicios = site.servicios.map((s) => s.titulo)

export default function Footer() {
  const { direccion, horarios, whatsapp, email, instagram } = site

  return (
    <footer className="bg-petroleo-900 pt-14 pb-28 text-agua/85 sm:pb-24">
      <div className="contenedor">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Logo claro />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-agua/80">
              Centro de kinesiología y rehabilitación en Palermo, CABA. Tratamientos uno a uno con
              kinesiólogos matriculados.
            </p>
            <a
              href={waLink(mensajes.turno)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa btn--sm mt-5"
            >
              <WhatsAppIcon size={16} />
              Sacá tu turno
            </a>
          </div>

          <nav aria-label="Secciones del sitio">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {navegacion.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="text-agua/80 transition-colors hover:text-white"
                  >
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Tratamientos
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {servicios.map((titulo) => (
                <li key={titulo}>
                  <a href="#servicios" className="text-agua/80 transition-colors hover:text-white">
                    {titulo}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Contacto
            </h2>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-agua" aria-hidden="true" />
                <span className="text-agua/80">
                  {direccion.calle}, {direccion.barrio}
                  <br />
                  {direccion.ciudadCorta} ({direccion.cp})
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-agua" aria-hidden="true" />
                <a
                  href={`tel:+${whatsapp.numero}`}
                  className="text-agua/80 transition-colors hover:text-white"
                >
                  {whatsapp.visible}
                </a>
              </p>
              <p className="text-agua/80">
                {horarios[0].resumen}: {horarios[0].detalle}
                <br />
                {horarios[1].resumen}: {horarios[1].detalle}
              </p>
              <p>
                <a
                  href={`mailto:${email}`}
                  className="text-agua/80 transition-colors hover:text-white"
                >
                  {email}
                </a>
              </p>
              <p>
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-agua/80 transition-colors hover:text-white"
                >
                  <InstagramIcon size={15} />
                  {instagram.handle}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-agua/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.anio} {site.nombre}. Todos los derechos reservados.
          </p>
          <p>
            Kinesiología y rehabilitación en Palermo, Ciudad Autónoma de Buenos Aires.
          </p>
        </div>
      </div>
    </footer>
  )
}
