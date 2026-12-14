import { CalendarCheck } from 'lucide-react'
import { site } from '../data/site.js'
import { foto, srcSet } from '../lib/images.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'

export default function Proceso() {
  const { pasos, imagenes } = site

  return (
    <section id="proceso" className="scroll-mt-24 bg-agua-50/70 py-16 sm:py-20 lg:py-24">
      <div className="contenedor grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-[28px] shadow-[var(--shadow-tarjeta)] ring-1 ring-black/5">
            <img
              src={foto(imagenes.pilates.id, 900, 1000)}
              srcSet={srcSet(imagenes.pilates.id, [520, 720, 900], 1000)}
              sizes="(min-width: 1024px) 42vw, 92vw"
              alt={imagenes.pilates.alt}
              width={900}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-agua-200 bg-white p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-petroleo text-white">
              <CalendarCheck size={19} aria-hidden="true" />
            </span>
            <p className="text-sm leading-snug text-tinta-suave">
              <span className="font-semibold text-tinta">Sesiones de 45 minutos, uno a uno.</span>{' '}
              Sin ayudantes ni equipos rotativos: siempre te atiende el mismo kinesiólogo.
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="etiqueta">Cómo trabajamos</p>
            <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
              Un camino claro, en cuatro pasos
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
              Desde la primera consulta sabés qué tenés, cuánto va a llevar y qué depende de vos.
            </p>
          </Reveal>

          <ol className="mt-8 space-y-3">
            {pasos.map((paso, i) => (
              <Reveal
                key={paso.titulo}
                as="li"
                delay={i * 70}
                className="relative flex gap-4 rounded-2xl border border-linea bg-white p-5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-agua-50 font-display text-sm font-semibold text-petroleo-800 ring-1 ring-agua-200">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[16px] text-tinta">{paso.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-tinta-suave">{paso.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120}>
            <a
              href={waLink(mensajes.turno)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary mt-8 w-full sm:w-auto"
            >
              Empezar con la evaluación
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
