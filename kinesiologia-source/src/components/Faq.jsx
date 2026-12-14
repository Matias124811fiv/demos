import { useState } from 'react'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'
import { site } from '../data/site.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Faq() {
  const [abierta, setAbierta] = useState(0)

  return (
    <section id="preguntas" className="scroll-mt-24 bg-agua-50/70 py-16 sm:py-20 lg:py-24">
      <div className="contenedor grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="etiqueta">Preguntas frecuentes</p>
          <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
            Todo lo que suelen preguntarnos
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
            Si te queda una duda que no está acá, escribinos: contestamos todos los mensajes en el
            horario de atención.
          </p>

          <div className="mt-6 rounded-2xl border border-agua-200 bg-white p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-tinta">
              <MessageCircleQuestion size={18} className="text-petroleo" aria-hidden="true" />
              ¿Te quedó otra duda?
            </p>
            <a
              href={waLink(mensajes.consulta)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa btn--sm mt-4 w-full sm:w-auto"
            >
              <WhatsAppIcon size={16} />
              Preguntar por WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul className="space-y-3">
            {site.faqs.map((faq, i) => {
              const estaAbierta = abierta === i
              return (
                <li key={faq.pregunta} className="overflow-hidden rounded-2xl border border-linea bg-white">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setAbierta(estaAbierta ? -1 : i)}
                      aria-expanded={estaAbierta}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-boton-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-tinta transition-colors hover:text-petroleo-800"
                    >
                      {faq.pregunta}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`shrink-0 text-petroleo transition-transform duration-300 ${
                          estaAbierta ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-boton-${i}`}
                    data-abierto={estaAbierta}
                    className="acordeon-panel"
                  >
                    <div>
                      <p className="px-5 pb-5 text-sm leading-relaxed text-tinta-suave">
                        {faq.respuesta}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
