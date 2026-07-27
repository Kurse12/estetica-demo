import { Sparkles } from 'lucide-react'
import { profesionalesDeServicio } from '@/data/equipo'
import { getServicio } from '@/data/servicios'
import { Imagen } from '@/components/ui/Imagen'
import { cn } from '@/lib/utils'

/**
 * Paso 2: con quién. "Cualquiera" queda primero y destacado porque abre muchos
 * más horarios; forzar la elección de una profesional reduce la disponibilidad.
 */
export function PasoProfesional({
  servicioId,
  profesionalId,
  onElegir,
}: {
  servicioId: string
  profesionalId: string | null
  onElegir: (id: string | null) => void
}) {
  const servicio = getServicio(servicioId)
  const disponibles = profesionalesDeServicio(servicioId)

  if (disponibles.length === 0) {
    return (
      <div>
        <h2 className="text-2xl">¿Con quién te querés atender?</h2>
        <p className="mt-4 rounded-card border border-borde bg-papel-alt p-4 text-tinta-suave">
          No tenemos profesionales asignadas a este servicio todavía. Escribinos y lo
          coordinamos por WhatsApp.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl">¿Con quién te querés atender?</h2>
      <p className="mt-2 text-tinta-suave">
        {servicio ? `Estas profesionales hacen ${servicio.nombre.toLowerCase()}.` : ''}
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <li className="sm:col-span-2">
          <button
            type="button"
            onClick={() => onElegir(null)}
            aria-pressed={profesionalId === null}
            className={cn(
              'focus-anillo flex w-full items-center gap-4 rounded-card border p-4 text-left transition-colors',
              profesionalId === null
                ? 'border-marca-600 bg-marca-50'
                : 'border-borde hover:border-marca-300',
            )}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-marca-100 text-marca-700">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-medium">Cualquiera disponible</span>
              <span className="block text-sm text-tinta-suave">
                Te asignamos a la primera que tenga lugar. Vas a ver más horarios.
              </span>
            </span>
          </button>
        </li>

        {disponibles.map((profesional) => {
          const elegida = profesional.id === profesionalId

          return (
            <li key={profesional.id}>
              <button
                type="button"
                onClick={() => onElegir(profesional.id)}
                aria-pressed={elegida}
                className={cn(
                  'focus-anillo flex h-full w-full items-center gap-4 rounded-card border p-4 text-left transition-colors',
                  elegida ? 'border-marca-600 bg-marca-50' : 'border-borde hover:border-marca-300',
                )}
              >
                <Imagen
                  src={profesional.foto}
                  alt=""
                  ratio="cuadrado"
                  className="h-14 w-14 shrink-0 rounded-full"
                />
                <span>
                  <span className="block font-medium">{profesional.nombre}</span>
                  <span className="block text-sm text-tinta-suave">{profesional.rol}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
