import { motion, useScroll, useSpring } from 'motion/react'

/**
 * Línea de progreso al pie del header.
 *
 * `useScroll` da el avance normalizado (0 a 1) y lo usamos directo como
 * `scaleX`, así el navegador lo resuelve en la capa de composición sin
 * recalcular layout en cada frame.
 */
export function ProgresoScroll() {
  const { scrollYProgress } = useScroll()

  // El resorte suaviza los saltos del scroll con rueda o teclado.
  const avance = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      // Decorativo: duplica una información que ya da la barra de scroll.
      aria-hidden="true"
      style={{ scaleX: avance }}
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-marca-500"
    />
  )
}
