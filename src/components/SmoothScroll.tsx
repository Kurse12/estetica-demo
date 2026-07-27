import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { RESPETAR_MOVIMIENTO_REDUCIDO } from '@/config'

/**
 * Scroll suave global, sincronizado con GSAP.
 *
 * Lenis toma el control del scroll y avisa a ScrollTrigger en cada frame; sin
 * ese puente las animaciones ancladas al scroll van desfasadas respecto de la
 * posición real de la página.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Quien pidió menos movimiento se queda con el scroll nativo, salvo que el
    // sitio esté configurado para forzar el movimiento (ver `config.ts`).
    const prefiereMenosMovimiento =
      RESPETAR_MOVIMIENTO_REDUCIDO &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefiereMenosMovimiento) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const alFrame = (tiempo: number) => lenis.raf(tiempo * 1000)
    gsap.ticker.add(alFrame)
    // GSAP suaviza el delta entre frames por defecto; con Lenis eso duplica el
    // amortiguado y el scroll se siente pesado.
    gsap.ticker.lagSmoothing(0)

    // Las imágenes que cargan tarde corren el contenido y desalinean los
    // triggers calculados antes de que ocupen su alto real.
    const alCargar = () => ScrollTrigger.refresh()
    window.addEventListener('load', alCargar)

    return () => {
      window.removeEventListener('load', alCargar)
      gsap.ticker.remove(alFrame)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
