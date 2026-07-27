import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function NoEncontrado() {
  useDocumentMeta(META_RUTAS.noEncontrado)

  return (
    <Section contenedor="angosto" className="py-24 text-center sm:py-32">
      <p className="font-display text-6xl text-marca-300">404</p>
      <h1 className="mt-4 text-3xl">No encontramos esta página</h1>
      <p className="mt-3 text-tinta-suave text-pretty">
        Puede que el enlace esté viejo o que la dirección tenga un error de tipeo.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/">Volver al inicio</ButtonLink>
        <ButtonLink to={META_RUTAS.reservar.path} variante="fantasma">
          Reservar un turno
        </ButtonLink>
      </div>
    </Section>
  )
}
