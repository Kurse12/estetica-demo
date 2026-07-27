import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Une clases condicionales resolviendo conflictos de Tailwind. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

const FORMATO_PRECIO = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export function formatearPrecio(precio: number | null): string {
  return precio === null ? 'A consultar' : FORMATO_PRECIO.format(precio)
}

export function formatearDuracion(minutos: number): string {
  if (minutos < 60) return `${minutos} min`
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`
}

const FORMATO_FECHA_LARGA = new Intl.DateTimeFormat('es-AR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** "viernes, 14 de agosto" a partir de un ISO o "YYYY-MM-DD". */
export function formatearFechaLarga(fecha: string): string {
  const d = fecha.length === 10 ? new Date(`${fecha}T00:00:00`) : new Date(fecha)
  return FORMATO_FECHA_LARGA.format(d)
}

/** Link de WhatsApp con mensaje prellenado. */
export function linkWhatsApp(numero: string, mensaje?: string): string {
  const base = `https://wa.me/${numero}`
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}
