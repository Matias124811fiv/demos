import { ArrowRight, MapPin, Clock } from 'lucide-react'
import { site } from '../data/site.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import { foto, srcSet } from '../lib/images.js'
import Reveal from './Reveal.jsx'
import Stars from './Stars.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Hero() {
  const { hero, imagenes, google, direccion, horarios } = site

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-agua-50 via-white to-white pt-[72px]"
    >
      {/* Manchas decorativas (aria-hidden: no aportan contenido) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-6 h-72 w-72 rounded-full bg-agua/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-44 h-80 w-80 rounded-full bg-agua-100 blur-3xl"
      />

      <div className="contenedor relative grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div>
          <Reveal>
            <p className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-petroleo" aria-hidden="true" />
              {hero.badge}
            </p>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-5 text-[2rem] leading-[1.08] text-tinta sm:text-[2.65rem] lg:text-[3.3rem]">
              Kinesiología en Palermo:{' '}
              <span className="relative inline-block text-petroleo">
                recuperá tu movimiento
                <svg
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full text-agua-200"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8c40-6 92-7 196-4"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              y volvé a hacer lo que te gusta
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-tinta-suave sm:text-base">
              {hero.parrafo}
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={waLink(mensajes.turno)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa"
              >
                <WhatsAppIcon size={19} />
                Sacá tu turno por WhatsApp
              </a>
              <a href="#servicios" className="btn btn--ghost">
                Ver servicios
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <ul className="mt-8 grid gap-3 text-[13.5px] text-tinta-suave sm:grid-cols-3">
              <li className="flex items-start gap-2">
                <MapPin size={17} className="mt-0.5 shrink-0 text-petroleo" aria-hidden="true" />
                <span>
                  {direccion.calle}, {direccion.barrio}
                  <br />
                  {direccion.ciudadCorta}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={17} className="mt-0.5 shrink-0 text-petroleo" aria-hidden="true" />
                <span>
                  {horarios[0].resumen} {horarios[0].detalle}
                  <br />
                  {horarios[1].resumen} {horarios[1].detalle}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Stars cantidad={5} size={13} className="mt-0.5" />
                <span>
                  {google.rating} de 5
                  <br />
                  {google.resenas} reseñas en Google
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={140} className="relative">
          <div className="relative overflow-hidden rounded-[28px] shadow-[var(--shadow-flotante)] ring-1 ring-black/5">
            <img
              src={foto(imagenes.hero.id, 1080, 1080)}
              srcSet={srcSet(imagenes.hero.id, [560, 780, 1080], 1080)}
              sizes="(min-width: 1024px) 46vw, 92vw"
              alt={imagenes.hero.alt}
              width={1080}
              height={1080}
              fetchPriority="high"
              decoding="async"
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[540px]"
            />

            {/* Tarjeta flotante con la calificación de Google */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/70 bg-white/95 p-3.5 shadow-[var(--shadow-tarjeta)] backdrop-blur sm:inset-x-4 sm:bottom-4 sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-tinta">
                    <Stars cantidad={5} size={15} />
                    {google.rating} de 5
                  </p>
                  <p className="mt-1 text-xs text-tinta-suave">
                    {google.resenas} reseñas en Google ·{' '}
                    <span className="font-medium text-petroleo-800">
                      {direccion.barrio}, {direccion.ciudadCorta}
                    </span>
                  </p>
                </div>
                <a
                  href={google.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-agua-50 px-3 py-2 text-xs font-semibold text-petroleo-800 transition-colors hover:bg-agua"
                >
                  Ver reseñas
                </a>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
