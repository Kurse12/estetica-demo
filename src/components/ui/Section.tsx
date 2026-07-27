import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { Container } from './Container'
import { TextoRevelado } from '@/components/TextoRevelado'
import { DURACION, SUAVIZADO } from '@/lib/animaciones'

interface SectionProps {
  children: ReactNode
  /** Ancla para la navegación por hash. */
  id?: string
  titulo?: string
  copete?: string
  descripcion?: string
  className?: string
  contenedor?: 'normal' | 'ancho' | 'angosto'
  /** Alterna el fondo para separar secciones contiguas. */
  fondo?: 'papel' | 'alt'
}

export function Section({
  children,
  id,
  titulo,
  copete,
  descripcion,
  className,
  contenedor = 'normal',
  fondo = 'papel',
}: SectionProps) {
  // El heading de la sección nombra la región para lectores de pantalla.
  const tituloId = id && titulo ? `${id}-titulo` : undefined

  return (
    <section
      id={id}
      aria-labelledby={tituloId}
      className={cn(
        'scroll-mt-20 py-16 sm:py-24',
        fondo === 'alt' && 'bg-papel-alt',
        className,
      )}
    >
      <Container size={contenedor}>
        {(copete || titulo || descripcion) && (
          <header className="mb-10 max-w-2xl sm:mb-14">
            {copete && (
              <motion.p
                data-animar
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: DURACION.normal, ease: SUAVIZADO }}
                className="mb-3 text-sm font-medium tracking-[0.2em] text-marca-600 uppercase"
              >
                {copete}
              </motion.p>
            )}

            {titulo && (
              <TextoRevelado className="text-3xl sm:text-4xl">
                <span id={tituloId}>{titulo}</span>
              </TextoRevelado>
            )}

            {descripcion && (
              <motion.p
                data-animar
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: DURACION.lenta, delay: 0.15, ease: SUAVIZADO }}
                className="mt-4 text-lg text-tinta-suave text-pretty"
              >
                {descripcion}
              </motion.p>
            )}
          </header>
        )}
        {children}
      </Container>
    </section>
  )
}
