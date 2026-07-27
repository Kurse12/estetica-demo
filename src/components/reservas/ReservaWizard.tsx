import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { BorradorReserva, SlotDisponible, Turno } from '@/types'
import { getServicioPorSlug } from '@/data/servicios'
import { getProfesionalPorSlug } from '@/data/equipo'
import { crearTurno, listarTurnos, ErrorReserva } from '@/lib/reservas'
import type { DatosFormularioReserva } from '@/lib/validacion'
import { Button } from '@/components/ui/Button'
import { Pasos } from './Pasos'
import { PASOS, type Paso } from './pasos-config'
import { PasoServicio } from './PasoServicio'
import { PasoProfesional } from './PasoProfesional'
import { PasoFechaHora } from './PasoFechaHora'
import { PasoDatos } from './PasoDatos'
import { ResumenReserva } from './ResumenReserva'
import { Confirmacion } from './Confirmacion'

const BORRADOR_VACIO: BorradorReserva = {
  servicioId: null,
  profesionalId: null,
  fecha: null,
  inicio: null,
  cliente: null,
}

/**
 * Orquestador del flujo de reserva.
 *
 * Mantiene el borrador, la agenda cargada y el paso actual. Cada paso es tonto:
 * recibe datos y avisa qué eligió la usuaria, sin saber que existe un wizard.
 */
export function ReservaWizard() {
  const [params] = useSearchParams()
  const [paso, setPaso] = useState<Paso>('servicio')
  const [borrador, setBorrador] = useState<BorradorReserva>(BORRADOR_VACIO)
  const [turnos, setTurnos] = useState<Turno[]>([])
  const [slotElegido, setSlotElegido] = useState<SlotDisponible | null>(null)
  const [confirmado, setConfirmado] = useState<Turno | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // La agenda existente es lo que descuenta horarios de la grilla.
  useEffect(() => {
    let vigente = true
    listarTurnos().then((cargados) => {
      if (vigente) setTurnos(cargados)
    })
    return () => {
      vigente = false
    }
  }, [])

  // Entradas desde el catálogo o la ficha de una profesional: "?servicio=" y
  // "?profesional=" saltean los pasos que ya vienen resueltos.
  useEffect(() => {
    const slugServicio = params.get('servicio')
    const slugProfesional = params.get('profesional')

    const servicio = slugServicio ? getServicioPorSlug(slugServicio) : undefined
    const profesional = slugProfesional ? getProfesionalPorSlug(slugProfesional) : undefined

    if (!servicio && !profesional) return

    setBorrador((previo) => ({
      ...previo,
      servicioId: servicio?.id ?? previo.servicioId,
      // Solo respetamos la profesional si realmente hace ese servicio.
      profesionalId:
        profesional && (!servicio || profesional.serviciosIds.includes(servicio.id))
          ? profesional.id
          : previo.profesionalId,
    }))

    if (servicio) setPaso(profesional ? 'fecha' : 'profesional')
  }, [params])

  const puedeAvanzar = useMemo(() => {
    switch (paso) {
      case 'servicio':
        return Boolean(borrador.servicioId)
      case 'profesional':
        // `null` es una respuesta válida ("cualquiera"), así que este paso
        // siempre se puede pasar una vez que hay servicio.
        return Boolean(borrador.servicioId)
      case 'fecha':
        return Boolean(borrador.inicio)
      case 'datos':
        return false
    }
  }, [paso, borrador])

  const irA = useCallback((destino: Paso) => {
    setError(null)
    setPaso(destino)
  }, [])

  const avanzar = useCallback(() => {
    const siguiente = PASOS[PASOS.indexOf(paso) + 1]
    if (siguiente) irA(siguiente)
  }, [paso, irA])

  const retroceder = useCallback(() => {
    const previo = PASOS[PASOS.indexOf(paso) - 1]
    if (previo) irA(previo)
  }, [paso, irA])

  const elegirServicio = useCallback((servicioId: string) => {
    setBorrador((previo) => {
      if (previo.servicioId === servicioId) return previo
      // Cambiar de servicio invalida profesional y horario: puede que la
      // profesional elegida no lo haga, o que el turno dure distinto.
      return { ...BORRADOR_VACIO, servicioId }
    })
    setSlotElegido(null)
    setError(null)
  }, [])

  const elegirProfesional = useCallback((profesionalId: string | null) => {
    setBorrador((previo) => {
      if (previo.profesionalId === profesionalId) return previo
      // Otra profesional, otra agenda: el horario elegido deja de ser válido.
      return { ...previo, profesionalId, fecha: null, inicio: null }
    })
    setSlotElegido(null)
  }, [])

  const elegirFecha = useCallback((fecha: string) => {
    setBorrador((previo) => ({ ...previo, fecha, inicio: null }))
    setSlotElegido(null)
  }, [])

  const elegirSlot = useCallback((slot: SlotDisponible) => {
    setSlotElegido(slot)
    setBorrador((previo) => ({ ...previo, inicio: slot.inicio }))
  }, [])

  const confirmar = useCallback(
    async (datos: DatosFormularioReserva) => {
      if (!borrador.servicioId || !slotElegido) return

      setEnviando(true)
      setError(null)

      try {
        const turno = await crearTurno({
          servicioId: borrador.servicioId,
          // Con "cualquiera", el slot ya trae asignada la profesional concreta.
          profesionalId: slotElegido.profesionalId,
          inicio: slotElegido.inicio,
          cliente: {
            nombre: datos.nombre,
            telefono: datos.telefono,
            email: datos.email,
          },
          notas: datos.notas,
        })

        setConfirmado(turno)
        setTurnos((previos) => [...previos, turno])
      } catch (e) {
        const mensaje =
          e instanceof ErrorReserva
            ? e.message
            : 'No pudimos confirmar el turno. Probá de nuevo en un momento.'
        setError(mensaje)

        // Si el horario se ocupó, volvemos a la grilla con la agenda al día.
        if (e instanceof ErrorReserva && e.codigo === 'SLOT_OCUPADO') {
          setTurnos(await listarTurnos())
          setBorrador((previo) => ({ ...previo, inicio: null }))
          setSlotElegido(null)
          setPaso('fecha')
        }
      } finally {
        setEnviando(false)
      }
    },
    [borrador.servicioId, slotElegido],
  )

  const reiniciar = useCallback(() => {
    setBorrador(BORRADOR_VACIO)
    setSlotElegido(null)
    setConfirmado(null)
    setError(null)
    setPaso('servicio')
  }, [])

  if (confirmado) {
    return <Confirmacion turno={confirmado} onReservarOtro={reiniciar} />
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
      <div>
        <Pasos actual={paso} />

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={paso}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {paso === 'servicio' && (
                <PasoServicio servicioId={borrador.servicioId} onElegir={elegirServicio} />
              )}

              {paso === 'profesional' && borrador.servicioId && (
                <PasoProfesional
                  servicioId={borrador.servicioId}
                  profesionalId={borrador.profesionalId}
                  onElegir={elegirProfesional}
                />
              )}

              {paso === 'fecha' && borrador.servicioId && (
                <PasoFechaHora
                  servicioId={borrador.servicioId}
                  profesionalId={borrador.profesionalId}
                  fecha={borrador.fecha}
                  inicio={borrador.inicio}
                  turnos={turnos}
                  onElegirFecha={elegirFecha}
                  onElegirSlot={elegirSlot}
                />
              )}

              {paso === 'datos' && (
                <PasoDatos onConfirmar={confirmar} enviando={enviando} error={error} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-borde pt-6">
          <Button
            variante="fantasma"
            onClick={retroceder}
            disabled={paso === PASOS[0]}
            className={paso === PASOS[0] ? 'invisible' : undefined}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Atrás
          </Button>

          {paso !== 'datos' && (
            <Button onClick={avanzar} disabled={!puedeAvanzar}>
              Continuar
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>

      <ResumenReserva
        borrador={borrador}
        profesionalAsignadaId={slotElegido?.profesionalId ?? null}
      />
    </div>
  )
}
