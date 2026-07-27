/**
 * Interruptores de comportamiento del sitio.
 */

/**
 * Si es `true`, el sitio respeta `prefers-reduced-motion: reduce` y desactiva
 * parallax, pin, revelados de texto, contadores, scroll suave y marquee.
 *
 * Está en `false` porque esto es una demo: interesa que el movimiento se vea
 * siempre, aunque quien mire tenga la preferencia activada en su sistema.
 *
 * ⚠️ Antes de pasar a producción, poner en `true`. Ignorar esa preferencia es
 * un problema real de accesibilidad: hay gente a la que el movimiento le
 * provoca mareo o náuseas. Toda la lógica de guarda sigue escrita y probada;
 * cambiar esta constante la reactiva entera, sin tocar nada más.
 *
 * Complemento obligatorio en `index.html`: la clase `forzar-movimiento` del
 * elemento `<html>` hace lo mismo para las animaciones de CSS. Las dos se
 * cambian juntas.
 */
export const RESPETAR_MOVIMIENTO_REDUCIDO = false

/**
 * Media query que envuelve las animaciones de GSAP.
 *
 * Con el respeto activo solo corren si no se pidió reducir movimiento; con el
 * respeto desactivado, `all` matchea siempre.
 */
export const MEDIA_CON_MOVIMIENTO = RESPETAR_MOVIMIENTO_REDUCIDO
  ? '(prefers-reduced-motion: no-preference)'
  : 'all'

/** Fragmento a concatenar en una media query compuesta (ver `Proceso`). */
export const Y_CON_MOVIMIENTO = RESPETAR_MOVIMIENTO_REDUCIDO
  ? ' and (prefers-reduced-motion: no-preference)'
  : ''

/** Rama alternativa para quien pidió menos movimiento. Vacía si no se respeta. */
export const O_SIN_MOVIMIENTO = RESPETAR_MOVIMIENTO_REDUCIDO
  ? ', (prefers-reduced-motion: reduce)'
  : ''
