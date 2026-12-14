import { ArrowUpRight, Bone, Droplets, Dumbbell, HeartPulse, PersonStanding, Stethoscope } from 'lucide-react'
import { site } from '../data/site.js'
import { waLink } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'

const iconos = { Bone, Dumbbell, PersonStanding, HeartPulse, Stethoscope, Droplets }

export default function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="contenedor">
        <div className="max-w-2xl">
          <Reveal>
            <p className="etiqueta">Servicios</p>
            <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
              Tratamientos de kinesiología en Palermo
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
              Cada lesión tiene su plan. Trabajamos con terapia manual, ejercicio terapéutico y
              educación sobre tu cuerpo para que la recuperación sea duradera, no un parche.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.servicios.map((servicio, i) => {
            const Icono = iconos[servicio.icono] ?? HeartPulse
            return (
              <Reveal
                key={servicio.id}
                as="article"
                delay={i * 60}
                className="card card--hover flex h-full flex-col p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-agua-50 text-petroleo-800 ring-1 ring-agua-200">
                  <Icono size={22} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] leading-snug text-tinta">{servicio.titulo}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-tinta-suave">
                  {servicio.desc}
                </p>
                <a
                  href={waLink(servicio.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-petroleo-800 transition-colors hover:text-petroleo-900"
                >
                  Consultar por WhatsApp
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> sobre {servicio.titulo}</span>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 text-sm text-tinta-suave">
            ¿No ves tu caso en la lista? Escribinos y te orientamos:{' '}
            <a
              href={waLink(site.mensajes.consulta)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-petroleo-800 underline decoration-agua-200 decoration-2 underline-offset-4 hover:decoration-petroleo"
            >
              hacemos una consulta sin cargo
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
