import { useReveal } from '../lib/useReveal.js'

/**
 * Envoltorio con animación de aparición al hacer scroll.
 * `delay` permite escalonar tarjetas (60, 120, 180...).
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ ...style, ...(delay ? { transitionDelay: `${delay}ms` } : null) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
