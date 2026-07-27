import { addMinutes, isBefore, parse } from 'date-fns'
import type { DiaSemana, Profesional, SlotDisponible, Turno } from '@/types'
import {
  ANTICIPACION_MINIMA_HS,
  INTERVALO_SLOTS_MIN,
  VENTANA_RESERVA_DIAS,
} from '@/data/negocio'
import { getServicio } from '@/data/servicios'
import { profesionalesDeServicio, getProfesional } from '@/data/equipo'

/**
 * Cálculo de disponibilidad.
 *
 * Todo se resuelve en hora local del navegador. Como el centro y sus clientas
 * están en la misma ciudad, alcanza para la demo; si algún día se reserva desde
 * otra zona horaria hay que pasar estos cálculos a la timezone del negocio
 * (`ZONA_HORARIA`) con una librería como `@date-fns/tz`.
 */

/** "YYYY-MM-DD" en hora local, sin el corrimiento que mete `toISOString()`. */
export function aFechaISO(fecha: Date): string {
  const y = fecha.getFullYear()
  const m = String(fecha.getMonth() + 1).padStart(2, '0')
  const d = String(fecha.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Combina "YYYY-MM-DD" y "HH:mm" en un `Date` local. */
export function combinarFechaHora(fecha: string, hora: string): Date {
  return parse(`${fecha} ${hora}`, 'yyyy-MM-dd HH:mm', new Date())
}

/** "HH:mm" a partir de un `Date`. */
export function aHoraLegible(fecha: Date): string {
  return `${String(fecha.getHours()).padStart(2, '0')}:${String(fecha.getMinutes()).padStart(2, '0')}`
}

/** Dos rangos se pisan si cada uno empieza antes de que termine el otro. */
function seSuperponen(inicioA: Date, finA: Date, inicioB: Date, finB: Date): boolean {
  return inicioA < finB && inicioB < finA
}

/**
 * Slots que una profesional puede ofrecer un día dado para un servicio,
 * ya descontando los turnos que tiene tomados.
 */
function slotsDeProfesional(
  profesional: Profesional,
  fecha: string,
  duracionMin: number,
  turnos: Turno[],
  ahora: Date,
): SlotDisponible[] {
  if (profesional.ausencias.includes(fecha)) return []

  const dia = combinarFechaHora(fecha, '00:00').getDay() as DiaSemana
  const franjas = profesional.horario[dia]
  if (!franjas || franjas.length === 0) return []

  // Turnos vigentes de esa profesional: los cancelados liberan el hueco.
  const ocupados = turnos
    .filter((t) => t.profesionalId === profesional.id && t.estado !== 'cancelado')
    .map((t) => ({ inicio: new Date(t.inicio), fin: new Date(t.fin) }))

  const minimo = addMinutes(ahora, ANTICIPACION_MINIMA_HS * 60)
  const slots: SlotDisponible[] = []

  for (const franja of franjas) {
    const apertura = combinarFechaHora(fecha, franja.desde)
    const cierre = combinarFechaHora(fecha, franja.hasta)

    for (
      let inicio = apertura;
      // El servicio tiene que terminar antes del cierre, no solo empezar.
      !isBefore(cierre, addMinutes(inicio, duracionMin));
      inicio = addMinutes(inicio, INTERVALO_SLOTS_MIN)
    ) {
      const fin = addMinutes(inicio, duracionMin)

      if (isBefore(inicio, minimo)) continue
      if (ocupados.some((o) => seSuperponen(inicio, fin, o.inicio, o.fin))) continue

      slots.push({
        inicio: inicio.toISOString(),
        etiqueta: aHoraLegible(inicio),
        profesionalId: profesional.id,
      })
    }
  }

  return slots
}

export interface ConsultaDisponibilidad {
  servicioId: string
  /** `null` = cualquier profesional habilitada para el servicio. */
  profesionalId?: string | null
  /** Fecha "YYYY-MM-DD". */
  fecha: string
  /** Turnos ya reservados con los que hay que evitar choques. */
  turnos: Turno[]
  /** Inyectable para poder testear con una hora fija. */
  ahora?: Date
}

/**
 * Slots libres para un servicio en una fecha, ordenados por hora.
 * Si no se fija profesional, cada horario aparece una sola vez y se asigna a la
 * primera disponible.
 */
export function obtenerDisponibilidad({
  servicioId,
  profesionalId = null,
  fecha,
  turnos,
  ahora = new Date(),
}: ConsultaDisponibilidad): SlotDisponible[] {
  const servicio = getServicio(servicioId)
  if (!servicio) return []

  let candidatas = profesionalesDeServicio(servicioId)
  if (profesionalId) {
    candidatas = candidatas.filter((p) => p.id === profesionalId)
  }
  if (candidatas.length === 0) return []

  const todos = candidatas.flatMap((p) =>
    slotsDeProfesional(p, fecha, servicio.duracionMin, turnos, ahora),
  )

  // Con "cualquier profesional" no tiene sentido mostrar el mismo horario
  // repetido: nos quedamos con una sola opción por hora.
  const porHora = new Map<string, SlotDisponible>()
  for (const slot of todos) {
    if (!porHora.has(slot.etiqueta)) porHora.set(slot.etiqueta, slot)
  }

  return [...porHora.values()].sort((a, b) => a.etiqueta.localeCompare(b.etiqueta))
}

/** `true` si la fecha cae dentro de la ventana en la que se acepta reservar. */
export function fechaReservable(fecha: string, ahora: Date = new Date()): boolean {
  const dia = combinarFechaHora(fecha, '00:00')
  const hoy = combinarFechaHora(aFechaISO(ahora), '00:00')
  const limite = new Date(hoy)
  limite.setDate(limite.getDate() + VENTANA_RESERVA_DIAS)
  return dia >= hoy && dia <= limite
}

/**
 * Fechas con al menos un slot libre, para pintar el calendario.
 * Devuelve un set de "YYYY-MM-DD".
 */
export function fechasConCupo(
  servicioId: string,
  profesionalId: string | null,
  desde: Date,
  dias: number,
  turnos: Turno[],
  ahora: Date = new Date(),
): Set<string> {
  const disponibles = new Set<string>()

  for (let i = 0; i < dias; i++) {
    const dia = new Date(desde)
    dia.setDate(dia.getDate() + i)
    const fecha = aFechaISO(dia)

    if (!fechaReservable(fecha, ahora)) continue
    if (obtenerDisponibilidad({ servicioId, profesionalId, fecha, turnos, ahora }).length > 0) {
      disponibles.add(fecha)
    }
  }

  return disponibles
}

/** Nombre de la profesional asignada a un slot, para el resumen de la reserva. */
export function nombreProfesionalDeSlot(slot: SlotDisponible): string {
  return getProfesional(slot.profesionalId)?.nombre ?? 'A confirmar'
}
