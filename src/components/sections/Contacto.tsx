import { MapPin, MessageCircle, Phone } from 'lucide-react'
import type { DiaSemana } from '@/types'
import { NEGOCIO, NOMBRES_DIAS } from '@/data/negocio'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/Reveal'
import { linkWhatsApp } from '@/lib/utils'

export function Contacto() {
  const { direccion, geo } = NEGOCIO
  const direccionCompleta = `${direccion.calle}, ${direccion.localidad}`
  const mapa = `https://www.openstreetmap.org/export/embed.html?bbox=${geo.lng - 0.004}%2C${geo.lat - 0.002}%2C${geo.lng + 0.004}%2C${geo.lat + 0.002}&layer=mapnik&marker=${geo.lat}%2C${geo.lng}`

  return (
    <Section
      id="contacto"
      fondo="alt"
      copete="Dónde estamos"
      titulo="Vení a conocernos"
      descripcion="Estamos a dos cuadras de la estación Scalabrini Ortiz. Si preferís, escribinos por WhatsApp y coordinamos."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal direccion="derecha">
          <div className="space-y-8">
            <div>
              <h3 className="flex items-center gap-2 text-lg">
                <MapPin size={18} aria-hidden="true" />
                Dirección
              </h3>
              <address className="mt-2 not-italic text-tinta-suave">
                {direccion.calle}
                <br />
                {direccion.localidad}, {direccion.provincia}
              </address>
            </div>

            <div>
              <h3 className="text-lg">Horarios de atención</h3>
              <dl className="mt-3 space-y-1.5 text-tinta-suave">
                {Object.entries(NEGOCIO.horario).map(([dia, franjas]) => (
                  <div key={dia} className="flex max-w-xs justify-between gap-6">
                    <dt>{NOMBRES_DIAS[Number(dia) as DiaSemana]}</dt>
                    <dd className="tabular-nums">
                      {(franjas ?? []).map((f) => `${f.desde} a ${f.hasta}`).join(', ')}
                    </dd>
                  </div>
                ))}
                <div className="flex max-w-xs justify-between gap-6">
                  <dt>Domingo</dt>
                  <dd>Cerrado</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3">
              <ButtonLink to={META_RUTAS.reservar.path}>Reservar turno online</ButtonLink>
              <ButtonLink
                to={linkWhatsApp(
                  NEGOCIO.whatsapp,
                  `¡Hola! Quería consultar por un turno en ${NEGOCIO.nombre}.`,
                )}
                externo
                variante="fantasma"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Escribir por WhatsApp
              </ButtonLink>
              <ButtonLink
                to={`tel:${NEGOCIO.telefono.replace(/\s|-/g, '')}`}
                externo
                variante="fantasma"
              >
                <Phone size={17} aria-hidden="true" />
                Llamar
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <Reveal direccion="izquierda">
          <iframe
            title={`Mapa con la ubicación de ${NEGOCIO.nombre} en ${direccionCompleta}`}
            src={mapa}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-card border border-borde lg:h-full lg:min-h-96"
          />
        </Reveal>
      </div>
    </Section>
  )
}
