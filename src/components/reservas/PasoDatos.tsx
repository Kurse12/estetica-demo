import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, Loader2 } from 'lucide-react'
import { esquemaReserva, type DatosFormularioReserva } from '@/lib/validacion'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface PasoDatosProps {
  onConfirmar: (datos: DatosFormularioReserva) => void
  enviando: boolean
  /** Error del alta (por ejemplo, el horario se ocupó mientras completaba). */
  error: string | null
}

/** Paso 4: datos de contacto y confirmación. */
export function PasoDatos({ onConfirmar, enviando, error }: PasoDatosProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosFormularioReserva>({
    resolver: zodResolver(esquemaReserva),
    mode: 'onBlur',
  })

  return (
    <div>
      <h2 className="text-2xl">Últimos datos y listo</h2>
      <p className="mt-2 text-tinta-suave">
        Los usamos para confirmarte el turno y avisarte si surge algún cambio.
      </p>

      <form onSubmit={handleSubmit(onConfirmar)} noValidate className="mt-6 space-y-5">
        <Campo
          id="nombre"
          etiqueta="Nombre y apellido"
          error={errors.nombre?.message}
          {...register('nombre')}
          autoComplete="name"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Campo
            id="telefono"
            etiqueta="Teléfono"
            tipo="tel"
            error={errors.telefono?.message}
            {...register('telefono')}
            autoComplete="tel"
            placeholder="11 5555-5555"
          />
          <Campo
            id="email"
            etiqueta="Email"
            tipo="email"
            error={errors.email?.message}
            {...register('email')}
            autoComplete="email"
          />
        </div>

        <div>
          <label htmlFor="notas" className="block text-sm font-medium">
            Aclaraciones <span className="font-normal text-tinta-suave">(opcional)</span>
          </label>
          <textarea
            id="notas"
            rows={3}
            {...register('notas')}
            aria-invalid={Boolean(errors.notas)}
            aria-describedby={errors.notas ? 'notas-error' : undefined}
            placeholder="Alergias, embarazo, tratamientos previos, lo que quieras contarnos."
            className="focus-anillo mt-1.5 w-full resize-y rounded-suave border border-borde bg-papel px-3 py-2"
          />
          {errors.notas && (
            <p id="notas-error" className="mt-1.5 text-sm text-marca-700">
              {errors.notas.message}
            </p>
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-suave border border-marca-300 bg-marca-50 p-3 text-sm text-marca-800"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}

        <Button type="submit" tamano="lg" disabled={enviando} className="w-full sm:w-auto">
          {enviando && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {enviando ? 'Confirmando…' : 'Confirmar turno'}
        </Button>

        <p className="text-xs text-tinta-suave">
          Al confirmar aceptás nuestra política de cancelación: avisanos con al menos 4 horas
          de anticipación si no vas a poder venir.
        </p>
      </form>
    </div>
  )
}

// `ComponentPropsWithRef` y no `InputHTMLAttributes`: `register()` devuelve un
// `ref` que tiene que llegar hasta el input real para que RHF lo registre.
interface CampoProps extends React.ComponentPropsWithRef<'input'> {
  id: string
  etiqueta: string
  tipo?: string
  error?: string
}

/**
 * Input con label y error asociados por id: sin esto el lector de pantalla
 * anuncia el campo sin decir qué está mal.
 */
function Campo({ id, etiqueta, tipo = 'text', error, ...props }: CampoProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {etiqueta}
      </label>
      <input
        id={id}
        type={tipo}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'focus-anillo mt-1.5 w-full rounded-suave border bg-papel px-3 py-2',
          error ? 'border-marca-500' : 'border-borde',
        )}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-marca-700">
          {error}
        </p>
      )}
    </div>
  )
}
