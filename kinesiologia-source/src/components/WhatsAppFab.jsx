import { mensajes, waLink } from '../lib/whatsapp.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

/**
 * Botón flotante de WhatsApp (verde oficial #25D366) con un pulso suave.
 * El pulso se desactiva con prefers-reduced-motion (ver index.css).
 */
export default function WhatsAppFab() {
  return (
    <a
      href={waLink(mensajes.turno)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Sacá tu turno por WhatsApp"
      className="fab fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6 sm:h-[60px] sm:w-[60px]"
    >
      <WhatsAppIcon size={30} />
      <span className="sr-only">Sacá tu turno por WhatsApp</span>
    </a>
  )
}
