import { BadgeCheck } from 'lucide-react'
import { site } from '../data/site.js'
import { foto, srcSet } from '../lib/images.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Equipo() {
  return (
    <section id="equipo" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="contenedor">
        <div className="max-w-2xl">
          <Reveal>
            <p className="etiqueta">Equipo</p>
            <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
              Kinesiólogos matriculados, siempre los mismos
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
              Somos un equipo chico y eso es a propósito: quien te evalúa es quien te trata, de la
              primera sesión al alta.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {site.equipo.map((persona, i) => (
            <Reveal
              key={persona.nombre}
              as="article"
              delay={i * 90}
              className="card card--hover overflow-hidden"
            >
              <div className="flex flex-col gap-5 p-5 sm:p-6">
                <img
                  src={foto(persona.foto, 640, 640)}
                  srcSet={srcSet(persona.foto, [320, 480, 640], 640)}
                  sizes="(min-width: 640px) 42vw, 88vw"
                  alt={persona.fotoAlt}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full rounded-2xl object-cover object-top sm:h-60"
                />
                <div>
                  <h3 className="text-[18px] text-tinta">{persona.nombre}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-petroleo-800">
                    {persona.rol}
                    <span className="inline-flex items-center gap-1 rounded-full bg-agua-50 px-2 py-0.5 text-[11px] font-semibold text-petroleo-800 ring-1 ring-agua-200">
                      <BadgeCheck size={12} aria-hidden="true" />
                      {persona.matricula}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-tinta-suave">{persona.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-linea bg-agua-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-snug text-tinta-suave">
              <span className="font-semibold text-tinta">¿No sabés con quién te conviene empezar?</span>{' '}
              Contanos qué te pasa y te derivamos al profesional indicado.
            </p>
            <a
              href={waLink(mensajes.consulta)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm shrink-0"
            >
              <WhatsAppIcon size={16} />
              Hacer una consulta
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
