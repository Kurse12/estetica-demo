/** Comprobación manual del motor de turnos. Se ejecuta con `npm run verificar`. */
import type { Turno } from '@/types'
import { obtenerDisponibilidad, fechasConCupo, aFechaISO } from '@/lib/disponibilidad'
import { getServicio } from '@/data/servicios'
import { profesionalesDeServicio } from '@/data/equipo'

const fallos: string[] = []

function chequear(nombre: string, condicion: boolean, detalle = '') {
  const marca = condicion ? '✓' : '✗'
  console.log(`  ${marca} ${nombre}${detalle ? ` — ${detalle}` : ''}`)
  if (!condicion) fallos.push(nombre)
}

// Un lunes al mediodía, bien dentro de la ventana de reserva.
const ahora = new Date(2026, 7, 10, 12, 0, 0)
const lunes = aFechaISO(ahora)
const servicioId = 'srv-limpieza-profunda'
const servicio = getServicio(servicioId)!

console.log(`\nServicio: ${servicio.nombre} (${servicio.duracionMin} min)`)
console.log(`Fecha de prueba: ${lunes} (lunes), hora simulada 12:00\n`)

// 1. Agenda vacía: debe haber slots.
const libres = obtenerDisponibilidad({ servicioId, fecha: lunes, turnos: [], ahora })
chequear('Genera slots con la agenda vacía', libres.length > 0, `${libres.length} slots`)

// 2. Respeta la anticipación mínima (2 h): nada antes de las 14:00.
const primerSlot = libres[0]
chequear(
  'Respeta la anticipación mínima de 2 h',
  primerSlot !== undefined && primerSlot.etiqueta >= '14:00',
  `primer slot ${primerSlot?.etiqueta}`,
)

// 3. El último slot debe terminar antes del cierre (Valentina cierra 17:00
//    los lunes, servicio de 60 min → último inicio válido 16:00).
const ultimo = libres.at(-1)
chequear(
  'El último turno termina antes del cierre',
  ultimo !== undefined && ultimo.etiqueta <= '16:00',
  `último slot ${ultimo?.etiqueta}`,
)

// 4. Un turno tomado bloquea su franja y las que se superponen.
const profesionalId = primerSlot.profesionalId
const ocupado: Turno = {
  id: 't1',
  servicioId,
  profesionalId,
  inicio: primerSlot.inicio,
  fin: new Date(new Date(primerSlot.inicio).getTime() + servicio.duracionMin * 60000).toISOString(),
  estado: 'confirmado',
  cliente: { nombre: 'Test', telefono: '1155555555', email: 't@t.com' },
  creadoEn: ahora.toISOString(),
}

const conOcupado = obtenerDisponibilidad({
  servicioId,
  profesionalId,
  fecha: lunes,
  turnos: [ocupado],
  ahora,
})
const soloDeEsaPro = libres.filter((s) => s.profesionalId === profesionalId)
chequear(
  'Un turno tomado quita horarios',
  conOcupado.length < soloDeEsaPro.length,
  `${soloDeEsaPro.length} → ${conOcupado.length}`,
)
chequear(
  'El horario ocupado ya no se ofrece',
  !conOcupado.some((s) => s.inicio === primerSlot.inicio),
)

// 5. Un turno cancelado libera el hueco de nuevo.
const conCancelado = obtenerDisponibilidad({
  servicioId,
  profesionalId,
  fecha: lunes,
  turnos: [{ ...ocupado, estado: 'cancelado' }],
  ahora,
})
chequear(
  'Cancelar libera el horario',
  conCancelado.some((s) => s.inicio === primerSlot.inicio),
)

// 6. Filtrar por profesional nunca da más opciones que "cualquiera".
chequear(
  'Filtrar por profesional no amplía la oferta',
  soloDeEsaPro.length <= libres.length,
)

// 7. Domingo: el centro no abre, no debe haber nada.
const domingo = aFechaISO(new Date(2026, 7, 9))
chequear(
  'Domingo sin turnos',
  obtenerDisponibilidad({ servicioId, fecha: domingo, turnos: [], ahora }).length === 0,
)

// 8. Las fechas con cupo se calculan sobre la ventana de reserva.
const conCupo = fechasConCupo(servicioId, null, ahora, 14, [], ahora)
chequear('Encuentra días con cupo en las próximas 2 semanas', conCupo.size > 0, `${conCupo.size} días`)
chequear('Ningún domingo entre los días con cupo', ![...conCupo].some((f) => new Date(`${f}T00:00:00`).getDay() === 0))

// 9. Coherencia de datos: toda profesional apunta a servicios que existen y
//    todo servicio tiene al menos alguien que lo haga.
const sinProfesional = ['srv-limpieza-profunda', 'srv-reductor', 'srv-extensiones'].filter(
  (id) => profesionalesDeServicio(id).length === 0,
)
chequear('Los servicios de prueba tienen profesional asignada', sinProfesional.length === 0)

console.log(
  fallos.length === 0
    ? '\n✓ Todas las comprobaciones pasaron.\n'
    : `\n✗ Fallaron ${fallos.length}: ${fallos.join(', ')}\n`,
)

if (fallos.length > 0) process.exit(1)
