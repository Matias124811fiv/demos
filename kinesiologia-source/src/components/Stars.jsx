import { Star } from 'lucide-react'

export default function Stars({ cantidad = 5, size = 16, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-ambar ${className}`.trim()}
      role="img"
      aria-label={`${cantidad} de 5 estrellas`}
    >
      {Array.from({ length: cantidad }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={0}
          fill="currentColor"
          aria-hidden="true"
        />
      ))}
    </span>
  )
}
