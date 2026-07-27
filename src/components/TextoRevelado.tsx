import { useRef, type ElementType, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText, TIEMPO } from '@/lib/gsap'
import { MEDIA_CON_MOVIMIENTO } from '@/config'
import { cn } from '@/lib/utils'

interface TextoReveladoProps {
  children: ReactNode
  /** Etiqueta a renderizar. Los títulos de sección suelen ser `h2`. */
  as?: ElementType
  className?: string
  /** `lineas` es más sobrio; `palabras` da un efecto más marcado. */
  unidad?: 'lineas' | 'palabras'
  /** Retardo antes de arrancar, en segundos. */
  delay?: number
  /** Anima al entrar en viewport. En `false` arranca al montar (útil en el hero). */
  alEntrar?: boolean
}

/**
 * Revelado de texto línea por línea con SplitText.
 *
 * Las líneas suben desde detrás de una máscara, que es el efecto que da la
 * sensación de "editorial" sin resultar llamativo. El texto original queda
 * intacto en el DOM: SplitText lo parte al ejecutarse y lo restaura al limpiar,
 * así que el HTML prerenderizado sigue siendo texto plano indexable.
 */
export function TextoRevelado({
  children,
  as: Tag = 'h2',
  className,
  unidad = 'lineas',
  delay = 0,
  alEntrar = true,
}: TextoReveladoProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const elemento = ref.current
      if (!elemento) return

      const mm = gsap.matchMedia()

      mm.add(MEDIA_CON_MOVIMIENTO, () => {
        const split = new SplitText(elemento, {
          type: unidad === 'lineas' ? 'lines' : 'words',
          // El wrapper con overflow oculto es lo que crea la máscara.
          linesClass: 'sr-split-linea',
          wordsClass: 'sr-split-palabra',
          mask: unidad === 'lineas' ? 'lines' : 'words',
        })

        const partes = unidad === 'lineas' ? split.lines : split.words

        const animacion = gsap.from(partes, {
          yPercent: 115,
          duration: TIEMPO.media,
          ease: 'suave',
          stagger: 0.09,
          delay,
          scrollTrigger: alEntrar
            ? { trigger: elemento, start: 'top 85%', once: true }
            : undefined,
        })

        return () => {
          animacion.kill()
          // Devuelve el texto a su markup original: si no, quedan los <div>
          // de las líneas y se rompe al recalcular en un resize.
          split.revert()
        }
      })

      return () => mm.revert()
    },
    { scope: ref, dependencies: [unidad, delay, alEntrar] },
  )

  return (
    <Tag ref={ref} data-animar className={cn('sr-split', className)}>
      {children}
    </Tag>
  )
}
