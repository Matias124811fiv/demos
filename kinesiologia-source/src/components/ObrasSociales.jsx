import { ShieldCheck } from 'lucide-react'
import { site } from '../data/site.js'
import { waLink } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'
import ObraSocialLogo from './ObraSocialLogo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function ObrasSociales() {
  return (
    <section
      id="obras-sociales"
      className="relative scroll-mt-24 overflow-hidden bg-petroleo-900 py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-petroleo/50 blur-3xl"
      />

      <div className="contenedor relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-agua">
              Obras sociales y prepagas
            </p>
            <h2 className="mt-3 text-[1.75rem] text-white sm:text-[2.1rem] lg:text-[2.4rem]">
              Atendemos obras sociales y prepagas
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-agua/90 sm:text-base">
              {site.obrasNota}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(site.mensajes.obrasSociales)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa"
              >
                <WhatsAppIcon size={19} />
                Consultar mi cobertura
              </a>
              <a
                href="#contacto"
                className="btn btn--ghost border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
              >
                Ver dirección y horarios
              </a>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-agua/80">
              <ShieldCheck size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              Te confirmamos cobertura y coseguro por escrito antes de la primera sesión.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {site.obrasSociales.map((obra) => (
                <li
                  key={obra}
                  className="flex h-16 items-center justify-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ObraSocialLogo nombre={obra} className="h-6 w-auto max-w-full sm:h-7" />
                  <span className="sr-only">{obra}</span>
                </li>
              ))}
              <li className="col-span-2 flex h-16 items-center justify-center rounded-xl border border-dashed border-white/25 px-3 text-center text-xs font-medium text-agua/90 sm:col-span-3">
                ¿Otra prepaga? Escribinos y lo verificamos
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
