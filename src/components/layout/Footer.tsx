import { Link } from 'react-router-dom'
// lucide-react v1 ya no trae íconos de marca; `Camera` va de placeholder hasta
// que sumemos el SVG oficial de Instagram en la pasada de diseño.
import { Camera, Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { DiaSemana } from '@/types'
import { NEGOCIO, NOMBRES_DIAS } from '@/data/negocio'
import { NAVEGACION, META_RUTAS } from '@/routes-meta'
import { Container } from '@/components/ui/Container'

export function Footer() {
  const dias = Object.entries(NEGOCIO.horario) as [string, { desde: string; hasta: string }[]][]

  return (
    <footer className="border-t border-borde bg-papel-alt">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-display text-xl">{NEGOCIO.nombre}</p>
          <p className="mt-3 max-w-xs text-sm text-tinta-suave text-pretty">
            {NEGOCIO.slogan}
          </p>
          {NEGOCIO.redes.instagram && (
            <a
              href={NEGOCIO.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-anillo mt-5 inline-flex items-center gap-2 rounded-suave text-sm hover:text-marca-700"
            >
              <Camera size={16} aria-hidden="true" />
              Seguinos en Instagram
            </a>
          )}
        </div>

        <div>
          <h2 className="font-display text-base">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm text-tinta-suave">
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <address className="not-italic">
                {NEGOCIO.direccion.calle}
                <br />
                {NEGOCIO.direccion.localidad}
              </address>
            </li>
            <li>
              <a
                href={`tel:${NEGOCIO.telefono.replace(/\s|-/g, '')}`}
                className="focus-anillo inline-flex gap-2 rounded-suave hover:text-marca-700"
              >
                <Phone size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {NEGOCIO.telefono}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${NEGOCIO.email}`}
                className="focus-anillo inline-flex gap-2 rounded-suave hover:text-marca-700"
              >
                <Mail size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {NEGOCIO.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="flex items-center gap-2 font-display text-base">
            <Clock size={16} aria-hidden="true" />
            Horarios
          </h2>
          <dl className="mt-4 space-y-1.5 text-sm text-tinta-suave">
            {dias.map(([dia, franjas]) => (
              <div key={dia} className="flex justify-between gap-4">
                <dt>{NOMBRES_DIAS[Number(dia) as DiaSemana]}</dt>
                <dd className="tabular-nums">
                  {franjas.map((f) => `${f.desde}–${f.hasta}`).join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Pie de página">
          <h2 className="font-display text-base">Secciones</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-tinta-suave">
            {NAVEGACION.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="focus-anillo rounded-suave hover:text-marca-700">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={META_RUTAS.reservar.path}
                className="focus-anillo rounded-suave hover:text-marca-700"
              >
                Reservar turno
              </Link>
            </li>
          </ul>
        </nav>
      </Container>

      <div className="border-t border-borde">
        <Container className="py-6 text-xs text-tinta-suave">
          © {new Date().getFullYear()} {NEGOCIO.nombre}. Todos los derechos reservados.
        </Container>
      </div>
    </footer>
  )
}
