import { site } from '../data/site.js'

/**
 * Arma un link de WhatsApp con mensaje precargado.
 *   waLink()            -> abre el chat vacío
 *   waLink('Hola!')     -> abre el chat con el texto ya escrito
 * El número y los mensajes salen de src/data/site.js (única fuente de verdad).
 */
export function waLink(mensaje) {
  const base = `https://wa.me/${site.whatsapp.numero}`
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}

export const mensajes = site.mensajes

export default waLink
