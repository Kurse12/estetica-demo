import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Header } from './Header'
import { Footer } from './Footer'
import { SmoothScroll } from '@/components/SmoothScroll'
import { ScrollTrigger } from '@/lib/gsap'
import { DURACION, SUAVIZADO } from '@/lib/animaciones'

/** Al cambiar de ruta arrancamos arriba, salvo que la URL apunte a un ancla. */
function useScrollAlNavegar() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

export function Layout() {
  const { pathname } = useLocation()
  useScrollAlNavegar()

  return (
    <SmoothScroll>
      <a
        href="#contenido"
        className="focus-anillo sr-only rounded-suave bg-marca-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Saltar al contenido
      </a>
      <Header />

      <main id="contenido">
        {/*
          `initial={false}` desactiva la animación de entrada del primer montaje:
          el HTML llega prerenderizado y visible, y no queremos que aparezca con
          un fundido que no aporta nada en la carga inicial.
        */}
        <AnimatePresence mode="wait" initial={false} onExitComplete={onSalidaCompleta}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: DURACION.rapida, ease: SUAVIZADO }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </SmoothScroll>
  )
}

/**
 * La página saliente se desmonta y la nueva cambia el alto del documento; sin
 * recalcular, los ScrollTrigger de la ruta nueva quedan con las medidas viejas.
 */
function onSalidaCompleta() {
  ScrollTrigger.refresh()
}
