import { ExternalLink } from 'lucide-react'
import { site } from '../data/site.js'
import Reveal from './Reveal.jsx'
import Stars from './Stars.jsx'

export default function Opiniones() {
  const { opiniones, google } = site

  return (
    <section id="opiniones" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="contenedor">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <p className="etiqueta">Opiniones</p>
            <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
              Lo que dicen nuestros pacientes
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
              Reseñas reales de personas que llegaron con dolor y hoy entrenan, juegan y duermen
              mejor.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex items-center gap-3 rounded-2xl border border-linea bg-agua-50/70 px-4 py-3">
              <span className="font-display text-2xl font-semibold text-petroleo-900">
                {google.rating}
              </span>
              <span className="text-xs leading-tight text-tinta-suave">
                <Stars cantidad={5} size={13} />
                <br />
                {google.resenas} reseñas
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {opiniones.map((opinion, i) => (
            <Reveal
              key={opinion.nombre}
              as="figure"
              delay={i * 70}
              className="card card--hover flex h-full flex-col p-5"
            >
              <Stars cantidad={opinion.estrellas} size={15} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-tinta">
                “{opinion.texto}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 border-t border-linea pt-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-agua-50 font-display text-xs font-semibold text-petroleo-800 ring-1 ring-agua-200">
                  {opinion.nombre.charAt(0)}
                </span>
                <span className="text-xs leading-tight">
                  <span className="block font-semibold text-tinta">{opinion.nombre}</span>
                  <span className="block text-tinta-suave">{opinion.contexto}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <a
            href={google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-petroleo-800 underline decoration-agua-200 decoration-2 underline-offset-4 transition-colors hover:decoration-petroleo"
          >
            Leer todas las reseñas en Google
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
