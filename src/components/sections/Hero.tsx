import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { CalendarCheck, MapPin, Star } from 'lucide-react'
import { NEGOCIO } from '@/data/negocio'
import { TESTIMONIOS, puntajePromedio } from '@/data/trabajos'
import { META_RUTAS } from '@/routes-meta'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Imagen } from '@/components/ui/Imagen'
import { TextoRevelado } from '@/components/TextoRevelado'
import { gsap, TIEMPO } from '@/lib/gsap'
import { MEDIA_CON_MOVIMIENTO } from '@/config'

export function Hero() {
  const contenedor = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA_CON_MOVIMIENTO, () => {
        // Entrada al cargar. El título lo maneja TextoRevelado por su cuenta;
        // acá escalonamos lo que lo rodea para que entre en cascada detrás.
        const entrada = gsap.timeline({
          defaults: { ease: 'suave', duration: TIEMPO.media },
        })

        entrada
          .from('[data-hero="ubicacion"]', { opacity: 0, y: 12 })
          .from('[data-hero="bajada"]', { opacity: 0, y: 20 }, 0.45)
          .from('[data-hero="acciones"] > *', { opacity: 0, y: 16, stagger: 0.1 }, 0.6)
          .from('[data-hero="prueba"]', { opacity: 0, y: 12 }, 0.75)
          .from(
            '[data-hero="foto"]',
            {
              // Recorte que se abre de abajo hacia arriba: descubre la foto en
              // vez de desvanecerla, que se lee más cuidado.
              clipPath: 'inset(100% 0% 0% 0%)',
              scale: 1.12,
              duration: TIEMPO.larga * 1.2,
            },
            0.15,
          )

        // Parallax: la foto se mueve más lento que el resto al scrollear.
        const parallax = gsap.to('[data-hero="foto"] img', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: contenedor.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        // El texto se va desvaneciendo apenas antes que la imagen.
        const desvanecido = gsap.to('[data-hero="texto"]', {
          opacity: 0,
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: contenedor.current,
            start: 'center center',
            end: 'bottom top',
            scrub: true,
          },
        })

        return () => {
          entrada.kill()
          parallax.kill()
          desvanecido.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: contenedor },
  )

  return (
    <div ref={contenedor} data-animar className="border-b border-borde">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div data-hero="texto">
          <p
            data-hero="ubicacion"
            className="mb-4 flex items-center gap-2 text-sm text-tinta-suave"
          >
            <MapPin size={15} aria-hidden="true" />
            {NEGOCIO.direccion.localidad}
          </p>

          <TextoRevelado
            as="h1"
            alEntrar={false}
            delay={0.15}
            className="text-4xl leading-tight sm:text-5xl lg:text-6xl"
          >
            {NEGOCIO.slogan}
          </TextoRevelado>

          <p
            data-hero="bajada"
            className="mt-6 max-w-lg text-lg text-tinta-suave text-pretty"
          >
            {NEGOCIO.descripcion}
          </p>

          <div data-hero="acciones" className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to={META_RUTAS.reservar.path} tamano="lg" magnetico>
              <CalendarCheck size={18} aria-hidden="true" />
              Reservar turno
            </ButtonLink>
            <ButtonLink to={META_RUTAS.servicios.path} variante="fantasma" tamano="lg">
              Ver servicios
            </ButtonLink>
          </div>

          <p
            data-hero="prueba"
            className="mt-8 flex items-center gap-2 text-sm text-tinta-suave"
          >
            <Star size={16} className="fill-marca-500 text-marca-500" aria-hidden="true" />
            <strong className="font-medium text-tinta">{puntajePromedio()}</strong>
            de 5 · {TESTIMONIOS.length} reseñas de clientas
          </p>
        </div>

        <div data-hero="foto" className="overflow-hidden rounded-card">
          <Imagen
            src="/img/hero.jpg"
            alt={`Sala de tratamientos de ${NEGOCIO.nombre}`}
            ratio="retrato"
            prioridad
            // Un poco más alta que el marco: deja recorrido para el parallax
            // sin que asome el fondo por el borde.
            className="scale-110"
          />
        </div>
      </Container>
    </div>
  )
}
