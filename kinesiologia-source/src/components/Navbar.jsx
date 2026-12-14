import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { site } from '../data/site.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const enlaces = [
  { href: '#servicios', texto: 'Servicios' },
  { href: '#proceso', texto: 'Cómo trabajamos' },
  { href: '#equipo', texto: 'Equipo' },
  { href: '#obras-sociales', texto: 'Obras sociales' },
  { href: '#opiniones', texto: 'Opiniones' },
  { href: '#contacto', texto: 'Contacto' },
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [conFondo, setConFondo] = useState(false)
  const [activo, setActivo] = useState('')

  // Fondo del header al scrollear
  useEffect(() => {
    const alScrollear = () => setConFondo(window.scrollY > 12)
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  // Sección activa (scrollspy)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const secciones = enlaces
      .map((e) => document.querySelector(e.href))
      .filter(Boolean)
    if (!secciones.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActivo(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    secciones.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Cerrar con Escape y bloquear el scroll de fondo con el menú abierto
  useEffect(() => {
    const alPresionar = (e) => {
      if (e.key === 'Escape') setAbierto(false)
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierto])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        conFondo || abierto
          ? 'border-b border-linea bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="contenedor-ancho flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  aria-current={activo === enlace.href ? 'true' : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    activo === enlace.href
                      ? 'bg-agua-50 text-petroleo-800'
                      : 'text-tinta-suave hover:bg-agua-50 hover:text-petroleo-800'
                  }`}
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={`tel:+${site.whatsapp.numero}`}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-semibold text-tinta-suave transition-colors hover:text-petroleo-800"
          >
            <Phone size={15} aria-hidden="true" />
            {site.whatsapp.visible}
          </a>
          <a
            href={waLink(mensajes.turno)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            <WhatsAppIcon size={17} />
            Sacá tu turno
          </a>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          className="grid h-11 w-11 place-items-center rounded-xl border border-linea bg-white text-tinta transition-colors hover:border-petroleo hover:text-petroleo-800 xl:hidden"
        >
          {abierto ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {abierto && (
        <div
          id="menu-movil"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-linea bg-white xl:hidden"
        >
          <div className="contenedor-ancho py-5">
            <ul className="grid gap-1">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    onClick={() => setAbierto(false)}
                    className="block rounded-xl px-3 py-3 text-[15px] font-medium text-tinta transition-colors hover:bg-agua-50 hover:text-petroleo-800"
                  >
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid gap-2">
              <a
                href={waLink(mensajes.turno)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa w-full"
                onClick={() => setAbierto(false)}
              >
                <WhatsAppIcon size={19} />
                Sacá tu turno por WhatsApp
              </a>
              <a
                href={`tel:+${site.whatsapp.numero}`}
                className="btn btn--ghost w-full"
                onClick={() => setAbierto(false)}
              >
                <Phone size={17} aria-hidden="true" />
                {site.whatsapp.visible}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
