import type { CategoriaServicio, Servicio } from '@/types'

export const CATEGORIAS: Record<CategoriaServicio, { nombre: string; descripcion: string }> = {
  facial: {
    nombre: 'Facial',
    descripcion: 'Limpiezas profundas, hidratación y tratamientos anti-age.',
  },
  corporal: {
    nombre: 'Corporal',
    descripcion: 'Reductores, reafirmantes y tratamientos para celulitis.',
  },
  depilacion: {
    nombre: 'Depilación',
    descripcion: 'Cera tibia, descartable e hipoalergénica.',
  },
  'manos-pies': {
    nombre: 'Manos y pies',
    descripcion: 'Manicura, pedicura y esmaltado semipermanente.',
  },
  'pestanas-cejas': {
    nombre: 'Pestañas y cejas',
    descripcion: 'Lifting, extensiones y diseño de cejas.',
  },
  masajes: {
    nombre: 'Masajes',
    descripcion: 'Descontracturantes, drenaje linfático y relajantes.',
  },
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'srv-limpieza-profunda',
    slug: 'limpieza-facial-profunda',
    nombre: 'Limpieza facial profunda',
    categoria: 'facial',
    descripcion:
      'Higiene completa con vapor ozono, extracción de comedones, alta frecuencia y máscara calmante. Ideal para pieles mixtas y grasas.',
    duracionMin: 60,
    precio: 28000,
    imagen: '/img/servicios/limpieza-profunda.jpg',
    destacado: true,
  },
  {
    id: 'srv-hidra-glow',
    slug: 'hidratacion-glow',
    nombre: 'Hidratación Glow',
    categoria: 'facial',
    descripcion:
      'Protocolo con ácido hialurónico y vitamina C. Devuelve luminosidad y suaviza líneas finas en una sola sesión.',
    duracionMin: 45,
    precio: 32000,
    imagen: '/img/servicios/hidratacion-glow.jpg',
    destacado: true,
  },
  {
    id: 'srv-peeling',
    slug: 'peeling-quimico',
    nombre: 'Peeling químico',
    categoria: 'facial',
    descripcion:
      'Renovación celular con ácidos de grado profesional. Trabaja manchas, marcas de acné y textura irregular. Requiere evaluación previa.',
    duracionMin: 50,
    precio: null,
    imagen: '/img/servicios/peeling.jpg',
    destacado: false,
  },
  {
    id: 'srv-drenaje',
    slug: 'drenaje-linfatico',
    nombre: 'Drenaje linfático',
    categoria: 'masajes',
    descripcion:
      'Maniobras suaves que estimulan la circulación y reducen la retención de líquidos. Muy recomendado en post-operatorios.',
    duracionMin: 60,
    precio: 30000,
    imagen: '/img/servicios/drenaje.jpg',
    destacado: true,
  },
  {
    id: 'srv-descontracturante',
    slug: 'masaje-descontracturante',
    nombre: 'Masaje descontracturante',
    categoria: 'masajes',
    descripcion:
      'Presión profunda sobre espalda, cuello y hombros para liberar tensión acumulada.',
    duracionMin: 50,
    precio: 27000,
    imagen: '/img/servicios/descontracturante.jpg',
    destacado: false,
  },
  {
    id: 'srv-reductor',
    slug: 'tratamiento-reductor',
    nombre: 'Tratamiento reductor',
    categoria: 'corporal',
    descripcion:
      'Combinación de ultracavitación y radiofrecuencia para moldear abdomen, flancos y piernas. Se trabaja por sesiones.',
    duracionMin: 75,
    precio: 38000,
    imagen: '/img/servicios/reductor.jpg',
    destacado: true,
  },
  {
    id: 'srv-reafirmante',
    slug: 'reafirmante-corporal',
    nombre: 'Reafirmante corporal',
    categoria: 'corporal',
    descripcion:
      'Radiofrecuencia más activos tensores para mejorar firmeza y elasticidad de la piel.',
    duracionMin: 60,
    precio: 35000,
    imagen: '/img/servicios/reafirmante.jpg',
    destacado: false,
  },
  {
    id: 'srv-depilacion-piernas',
    slug: 'depilacion-piernas-completas',
    nombre: 'Depilación piernas completas',
    categoria: 'depilacion',
    descripcion: 'Cera tibia descartable, con gel calmante post-depilación.',
    duracionMin: 45,
    precio: 22000,
    imagen: '/img/servicios/depilacion-piernas.jpg',
    destacado: false,
  },
  {
    id: 'srv-depilacion-cavado',
    slug: 'depilacion-cavado',
    nombre: 'Depilación cavado',
    categoria: 'depilacion',
    descripcion: 'Cera hipoalergénica pensada para zonas sensibles.',
    duracionMin: 30,
    precio: 15000,
    imagen: '/img/servicios/depilacion-cavado.jpg',
    destacado: false,
  },
  {
    id: 'srv-semipermanente',
    slug: 'esmaltado-semipermanente',
    nombre: 'Esmaltado semipermanente',
    categoria: 'manos-pies',
    descripcion:
      'Manicura completa con esmaltado en gel. Dura hasta tres semanas sin saltar.',
    duracionMin: 60,
    precio: 20000,
    imagen: '/img/servicios/semipermanente.jpg',
    destacado: true,
  },
  {
    id: 'srv-pedicura',
    slug: 'pedicura-spa',
    nombre: 'Pedicura spa',
    categoria: 'manos-pies',
    descripcion:
      'Baño de inmersión, exfoliación, tratamiento de durezas y masaje con crema hidratante.',
    duracionMin: 60,
    precio: 24000,
    imagen: '/img/servicios/pedicura.jpg',
    destacado: false,
  },
  {
    id: 'srv-lifting-pestanas',
    slug: 'lifting-de-pestanas',
    nombre: 'Lifting de pestañas',
    categoria: 'pestanas-cejas',
    descripcion:
      'Curvatura natural desde la raíz con nutrición de keratina. Resultado de seis a ocho semanas.',
    duracionMin: 60,
    precio: 26000,
    imagen: '/img/servicios/lifting-pestanas.jpg',
    destacado: true,
  },
  {
    id: 'srv-extensiones',
    slug: 'extensiones-de-pestanas',
    nombre: 'Extensiones de pestañas',
    categoria: 'pestanas-cejas',
    descripcion:
      'Técnica pelo a pelo o volumen ruso, adaptada a la forma del ojo. Incluye asesoramiento de mantenimiento.',
    duracionMin: 90,
    precio: 42000,
    imagen: '/img/servicios/extensiones.jpg',
    destacado: false,
  },
  {
    id: 'srv-diseno-cejas',
    slug: 'diseno-de-cejas',
    nombre: 'Diseño de cejas',
    categoria: 'pestanas-cejas',
    descripcion:
      'Perfilado con pinza y cera según visagismo, con opción de henna para dar densidad.',
    duracionMin: 30,
    precio: 14000,
    imagen: '/img/servicios/cejas.jpg',
    destacado: false,
  },
]

export const SERVICIOS_POR_ID = new Map(SERVICIOS.map((s) => [s.id, s]))

export function getServicio(id: string): Servicio | undefined {
  return SERVICIOS_POR_ID.get(id)
}

export function getServicioPorSlug(slug: string): Servicio | undefined {
  return SERVICIOS.find((s) => s.slug === slug)
}

export function serviciosDestacados(): Servicio[] {
  return SERVICIOS.filter((s) => s.destacado)
}

export function serviciosPorCategoria(categoria: CategoriaServicio): Servicio[] {
  return SERVICIOS.filter((s) => s.categoria === categoria)
}
