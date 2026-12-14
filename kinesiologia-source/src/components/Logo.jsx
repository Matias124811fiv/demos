import { Activity } from 'lucide-react'
import { site } from '../data/site.js'

/** Marca del centro: isotipo + nombre. `claro` para fondos oscuros. */
export default function Logo({ claro = false, compacto = false, className = '' }) {
  return (
    <a
      href="#inicio"
      className={`flex items-center gap-2.5 ${className}`.trim()}
      aria-label={`${site.nombre} — ir al inicio`}
    >
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
          claro ? 'bg-agua text-petroleo-900' : 'bg-petroleo text-white'
        }`}
      >
        <Activity size={20} strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[16px] font-semibold tracking-tight sm:text-[17px] ${
            claro ? 'text-white' : 'text-tinta'
          }`}
        >
          Kinesiología Palermo
        </span>
        {!compacto && (
          <span
            className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.16em] ${
              claro ? 'text-agua' : 'text-petroleo-800'
            }`}
          >
            Centro de Rehabilitación
          </span>
        )}
      </span>
    </a>
  )
}
