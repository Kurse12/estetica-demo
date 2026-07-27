import { Link } from 'react-router-dom'
import { Camera } from 'lucide-react'
import { motion } from 'motion/react'
import type { Profesional } from '@/types'
import { getServicio } from '@/data/servicios'
import { META_RUTAS } from '@/routes-meta'
import { Imagen } from '@/components/ui/Imagen'
import { itemEscalonado } from '@/lib/animaciones'

export function ProfesionalCard({
  profesional,
  /** En la landing alcanza con la foto y el rol; la ficha larga va en /equipo. */
  detallado = false,
}: {
  profesional: Profesional
  detallado?: boolean
}) {
  const especialidades = profesional.serviciosIds
    .map((id) => getServicio(id)?.nombre)
    .filter((n): n is string => Boolean(n))

  return (
    <motion.article
      variants={itemEscalonado}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-card border border-borde bg-papel transition-shadow duration-300 hover:shadow-lg hover:shadow-tinta/5"
    >
      <Imagen
        src={profesional.foto}
        alt={`Foto de ${profesional.nombre}`}
        ratio="retrato"
        zoomAlHover
      />

      <div className="p-5">
        <h3 className="text-lg">{profesional.nombre}</h3>
        <p className="mt-1 text-sm text-marca-700">{profesional.rol}</p>

        <p className="mt-3 text-sm text-tinta-suave text-pretty">{profesional.bio}</p>

        {detallado && especialidades.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs font-medium tracking-wide text-tinta-suave uppercase">
              Atiende
            </h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {especialidades.map((nombre) => (
                <li
                  key={nombre}
                  className="rounded-full bg-papel-alt px-2.5 py-1 text-xs text-tinta-suave"
                >
                  {nombre}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 flex items-center gap-4">
          <Link
            to={`${META_RUTAS.reservar.path}?profesional=${profesional.slug}`}
            className="focus-anillo rounded-suave text-sm font-medium text-marca-700 hover:underline"
          >
            Reservar con {profesional.nombre.split(' ')[0]}
          </Link>

          {profesional.redes?.instagram && (
            <a
              href={profesional.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-anillo rounded-suave text-tinta-suave hover:text-marca-700"
              aria-label={`Instagram de ${profesional.nombre}`}
            >
              <Camera size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
