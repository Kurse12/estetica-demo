import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { MEDIA_CON_MOVIMIENTO } from '@/config'

/**
 * Registro central de GSAP.
 *
 * Los plugins se registran una sola vez, al importar este módulo. Importar
 * `gsap` desde acá (y no desde 'gsap') garantiza que ScrollTrigger y SplitText
 * estén disponibles sin que cada componente tenga que acordarse de registrarlos.
 *
 * Desde GSAP 3.13 los plugins antes pagos vienen incluidos en el paquete
 * público, así que SplitText no necesita licencia ni registro de Club.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)

  // Curva propia: arranque decidido y frenada larga. Es el "acento" del sitio;
  // cambiarla acá cambia el carácter de todas las animaciones de GSAP.
  CustomEase.create('suave', '0.22, 1, 0.36, 1')
}

export { gsap, ScrollTrigger, SplitText }

/** Duraciones compartidas, en segundos. */
export const TIEMPO = {
  corta: 0.4,
  media: 0.8,
  larga: 1.2,
} as const

/**
 * Corre una animación bajo la media query de movimiento del sitio.
 *
 * `gsap.matchMedia()` revierte todo lo creado dentro del scope cuando la query
 * deja de aplicar, así que también cubre a quien cambia la preferencia del
 * sistema con la página abierta.
 *
 * Qué query se usa lo decide `MEDIA_CON_MOVIMIENTO` en `config.ts`.
 */
export function animarSiCorresponde(construir: () => void): () => void {
  const mm = gsap.matchMedia()
  mm.add(MEDIA_CON_MOVIMIENTO, construir)
  return () => mm.revert()
}
