import { addMinutes } from 'date-fns'
import type { BorradorReserva, DatosCliente, Turno } from '@/types'
import { getServicio } from '@/data/servicios'
import { obtenerDisponibilidad } from './disponibilidad'

/**
 * Capa de acceso a turnos.
 *
 * Hoy persiste en `localStorage` y simula latencia de red, pero la firma es la
 * de un cliente HTTP: cuando exista el backend real solo cambia el cuerpo de
 * estas funciones, no los componentes que las consumen.
 */

const CLAVE_STORAGE = 'estetica:turnos'
const LATENCIA_MS = 350

export type CodigoErrorReserva = 'SLOT_OCUPADO' | 'DATOS_INVALIDOS' | 'NO_ENCONTRADO'

export class ErrorReserva extends Error {
  // Campo declarado y asignado a mano: `erasableSyntaxOnly` no admite
  // parámetros-propiedad, porque no se pueden borrar sin emitir código.
  readonly codigo: CodigoErrorReserva

  constructor(message: string, codigo: CodigoErrorReserva) {
    super(message)
    this.name = 'ErrorReserva'
    this.codigo = codigo
  }
}

function demorar<T>(valor: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(valor), LATENCIA_MS))
}

/** En prerender no hay `window`; devolvemos agenda vacía en vez de romper. */
function leerStorage(): Turno[] {
  if (typeof window === 'undefined') return []
  try {
    const crudo = window.localStorage.getItem(CLAVE_STORAGE)
    return crudo ? (JSON.parse(crudo) as Turno[]) : []
  } catch {
    // Storage corrupto o bloqueado: preferimos agenda vacía antes que pantalla rota.
    return []
  }
}

function escribirStorage(turnos: Turno[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CLAVE_STORAGE, JSON.stringify(turnos))
  } catch {
    // Modo incógnito o cuota llena: el turno vive en memoria durante la sesión.
  }
}

function nuevoId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `turno-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export async function listarTurnos(): Promise<Turno[]> {
  return demorar(leerStorage())
}

/** Turnos de una fecha "YYYY-MM-DD" concreta. */
export async function listarTurnosDeFecha(fecha: string): Promise<Turno[]> {
  const turnos = leerStorage().filter((t) => t.inicio.startsWith(fecha))
  return demorar(turnos)
}

export interface DatosNuevoTurno {
  servicioId: string
  profesionalId: string
  /** Inicio del turno en ISO 8601. */
  inicio: string
  cliente: DatosCliente
  notas?: string
}

/**
 * Crea un turno revalidando la disponibilidad justo antes de guardarlo: entre
 * que la clienta ve la grilla y confirma, alguien más pudo tomar el horario.
 */
export async function crearTurno(datos: DatosNuevoTurno): Promise<Turno> {
  const servicio = getServicio(datos.servicioId)
  if (!servicio) {
    throw new ErrorReserva('El servicio elegido ya no está disponible.', 'DATOS_INVALIDOS')
  }

  const existentes = leerStorage()
  const fecha = datos.inicio.slice(0, 10)
  const sigueLibre = obtenerDisponibilidad({
    servicioId: datos.servicioId,
    profesionalId: datos.profesionalId,
    fecha,
    turnos: existentes,
  }).some((slot) => slot.inicio === datos.inicio)

  if (!sigueLibre) {
    throw new ErrorReserva(
      'Ese horario acaba de ocuparse. Elegí otro, por favor.',
      'SLOT_OCUPADO',
    )
  }

  const turno: Turno = {
    id: nuevoId(),
    servicioId: datos.servicioId,
    profesionalId: datos.profesionalId,
    inicio: datos.inicio,
    fin: addMinutes(new Date(datos.inicio), servicio.duracionMin).toISOString(),
    estado: 'confirmado',
    cliente: datos.cliente,
    notas: datos.notas,
    creadoEn: new Date().toISOString(),
  }

  escribirStorage([...existentes, turno])
  return demorar(turno)
}

export async function cancelarTurno(id: string): Promise<Turno> {
  const turnos = leerStorage()
  const turno = turnos.find((t) => t.id === id)
  if (!turno) {
    throw new ErrorReserva('No encontramos ese turno.', 'NO_ENCONTRADO')
  }

  const actualizado: Turno = { ...turno, estado: 'cancelado' }
  escribirStorage(turnos.map((t) => (t.id === id ? actualizado : t)))
  return demorar(actualizado)
}

/** `true` cuando el borrador tiene todo lo necesario para confirmar. */
export function borradorCompleto(
  borrador: BorradorReserva,
): borrador is BorradorReserva & {
  servicioId: string
  fecha: string
  inicio: string
  cliente: DatosCliente
} {
  return Boolean(
    borrador.servicioId && borrador.fecha && borrador.inicio && borrador.cliente,
  )
}

/** Borra la agenda local. Útil para reiniciar la demo. */
export function reiniciarAgenda(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(CLAVE_STORAGE)
}
