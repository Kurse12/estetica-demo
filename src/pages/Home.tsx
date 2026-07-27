import { Hero } from '@/components/sections/Hero'
import { Cifras } from '@/components/sections/Cifras'
import { ServiciosDestacados } from '@/components/sections/ServiciosDestacados'
import { Proceso } from '@/components/sections/Proceso'
import { TrabajosDestacados } from '@/components/sections/TrabajosDestacados'
import { EquipoDestacado } from '@/components/sections/EquipoDestacado'
import { Testimonios } from '@/components/sections/Testimonios'
import { Contacto } from '@/components/sections/Contacto'
import { Marquee } from '@/components/Marquee'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { META_RUTAS } from '@/routes-meta'
import { CATEGORIAS } from '@/data/servicios'

const PALABRAS_MARQUEE = Object.values(CATEGORIAS).map((c) => c.nombre)

export default function Home() {
  useDocumentMeta(META_RUTAS.home)

  return (
    <>
      <Hero />
      <Cifras />
      <ServiciosDestacados />
      {/* Respiro entre el catálogo y el bloque con pin. */}
      <Marquee items={PALABRAS_MARQUEE} duracion={45} />
      <Proceso />
      <TrabajosDestacados />
      <EquipoDestacado />
      <Testimonios />
      <Contacto />
    </>
  )
}
