import { useRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMovimientoReducido } from '@/hooks/useMovimientoReducido'
import { cn } from '@/lib/utils'

type Variante = 'primario' | 'secundario' | 'fantasma'
type Tamano = 'sm' | 'md' | 'lg'

const VARIANTES: Record<Variante, string> = {
  primario: 'bg-marca-600 text-white hover:bg-marca-700 disabled:hover:bg-marca-600',
  secundario: 'bg-tinta text-papel hover:bg-tinta/90',
  fantasma: 'border border-borde bg-transparent hover:bg-papel-alt',
}

const TAMANOS: Record<Tamano, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3.5 text-lg',
}

const BASE =
  'focus-anillo relative inline-flex items-center justify-center gap-2 rounded-suave font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50'

/** `Link` de React Router con las capacidades de animación de Motion. */
const LinkAnimado = motion.create(Link)

/** Cuánto se corre el botón hacia el cursor, como fracción de la distancia. */
const FUERZA_IMAN = 0.28

/**
 * Seguimiento del cursor con resorte.
 *
 * Devuelve los handlers y los valores animados; el componente decide sobre qué
 * elemento aplicarlos. Con "reducir movimiento" activo queda inerte.
 */
function useIman(activo: boolean) {
  const ref = useRef<HTMLElement>(null)
  const reduceMovimiento = useMovimientoReducido()
  const habilitado = activo && !reduceMovimiento

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  // Resorte blando: vuelve al centro sin rebotar de más.
  const resorte = { stiffness: 260, damping: 22, mass: 0.6 }
  const suaveX = useSpring(x, resorte)
  const suaveY = useSpring(y, resorte)

  const alMover = (e: React.MouseEvent) => {
    if (!habilitado || !ref.current) return
    const caja = ref.current.getBoundingClientRect()
    x.set((e.clientX - (caja.left + caja.width / 2)) * FUERZA_IMAN)
    y.set((e.clientY - (caja.top + caja.height / 2)) * FUERZA_IMAN)
  }

  const alSalir = () => {
    x.set(0)
    y.set(0)
  }

  return { ref, habilitado, estilo: { x: suaveX, y: suaveY }, alMover, alSalir }
}

interface ComunProps {
  children: ReactNode
  variante?: Variante
  tamano?: Tamano
  className?: string
  /** Atrae el botón hacia el cursor. Reservado para las llamadas principales. */
  magnetico?: boolean
}

/**
 * Motion redefine los eventos de animación y arrastre con firmas propias, que
 * chocan con las del DOM. Los sacamos del tipo: en un botón no se usan.
 */
type EventosEnConflicto =
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onDragEnter'
  | 'onDragExit'
  | 'onDragLeave'
  | 'onDragOver'

type ButtonProps = ComunProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children' | EventosEnConflicto
  >

export function Button({
  children,
  variante = 'primario',
  tamano = 'md',
  className,
  magnetico = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const iman = useIman(magnetico)
  const clases = cn(BASE, VARIANTES[variante], TAMANOS[tamano], className)

  return (
    <motion.button
      ref={iman.ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={clases}
      style={iman.habilitado ? iman.estilo : undefined}
      onMouseMove={iman.alMover}
      onMouseLeave={iman.alSalir}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

interface ButtonLinkProps extends ComunProps {
  to: string
  /** Fuerza `<a>` en lugar de `<Link>`: para tel:, mailto: y enlaces externos. */
  externo?: boolean
}

/** Mismo aspecto que `Button`, pero navega. */
export function ButtonLink({
  children,
  to,
  externo,
  variante = 'primario',
  tamano = 'md',
  className,
  magnetico = false,
}: ButtonLinkProps) {
  const iman = useIman(magnetico)
  const clases = cn(BASE, VARIANTES[variante], TAMANOS[tamano], className)

  const animacion = {
    style: iman.habilitado ? iman.estilo : undefined,
    onMouseMove: iman.alMover,
    onMouseLeave: iman.alSalir,
    whileTap: { scale: 0.97 },
  }

  if (externo) {
    return (
      <motion.a
        ref={iman.ref as React.Ref<HTMLAnchorElement>}
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={clases}
        {...animacion}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <LinkAnimado
      ref={iman.ref as React.Ref<HTMLAnchorElement>}
      to={to}
      className={clases}
      {...animacion}
    >
      {children}
    </LinkAnimado>
  )
}
