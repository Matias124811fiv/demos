import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { site } from '../data/site.js'
import { mensajes, waLink } from '../lib/whatsapp.js'
import InstagramIcon from './InstagramIcon.jsx'
import Reveal from './Reveal.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Contacto() {
  const { direccion, horarios, whatsapp, email, instagram, google } = site
  const mapaSrc = `https://www.google.com/maps?q=${encodeURIComponent(direccion.mapsQuery)}&output=embed`

  return (
    <section id="contacto" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="contenedor">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="etiqueta">Contacto</p>
              <h2 className="mt-3 text-[1.75rem] text-tinta sm:text-[2.1rem] lg:text-[2.4rem]">
                Sacá tu turno en Palermo
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-tinta-suave sm:text-base">
                Estamos sobre {direccion.calle}, a pocas cuadras de Plaza Italia. Llegás en subte
                (línea D), colectivo o en auto, con estacionamiento en la zona.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <address className="mt-8 space-y-4 not-italic">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-agua-50 text-petroleo-800 ring-1 ring-agua-200">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold text-tinta">Dirección</p>
                    <p className="text-tinta-suave">
                      {direccion.calle}, {direccion.barrio}
                      <br />
                      {direccion.ciudad} ({direccion.cp})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-agua-50 text-petroleo-800 ring-1 ring-agua-200">
                    <Clock size={18} aria-hidden="true" />
                  </span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold text-tinta">Horarios de atención</p>
                    {horarios.map((h) => (
                      <p key={h.resumen} className="text-tinta-suave">
                        {h.resumen}: {h.detalle}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-agua-50 text-petroleo-800 ring-1 ring-agua-200">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold text-tinta">WhatsApp y teléfono</p>
                    <a
                      href={`tel:+${whatsapp.numero}`}
                      className="text-tinta-suave transition-colors hover:text-petroleo-800"
                    >
                      {whatsapp.visible}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-agua-50 text-petroleo-800 ring-1 ring-agua-200">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold text-tinta">Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="text-tinta-suave transition-colors hover:text-petroleo-800"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              </address>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={waLink(mensajes.turno)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa"
                >
                  <WhatsAppIcon size={19} />
                  Escribinos por WhatsApp
                </a>
                <a
                  href={google.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost"
                >
                  <Navigation size={17} aria-hidden="true" />
                  Cómo llegar
                </a>
              </div>

              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-tinta-suave transition-colors hover:text-petroleo-800"
              >
                <InstagramIcon size={16} />
                Seguinos en Instagram {instagram.handle}
              </a>
            </Reveal>
          </div>

          <Reveal delay={100} className="relative">
            <div className="overflow-hidden rounded-[28px] border border-linea shadow-[var(--shadow-tarjeta)]">
              <iframe
                src={mapaSrc}
                title={`Mapa con la ubicación de ${site.nombre} en ${direccion.barrio}, ${direccion.ciudadCorta}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                style={{ border: 0 }}
                className="h-[340px] w-full sm:h-[420px] lg:h-[560px]"
              />
            </div>
            <p className="mt-3 text-xs text-tinta-suave">
              {direccion.calle}, {direccion.barrio} · {direccion.ciudadCorta} ·{' '}
              <a
                href={google.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-petroleo-800 underline decoration-agua-200 decoration-2 underline-offset-4"
              >
                ver en Google Maps
              </a>
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
