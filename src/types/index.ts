/**
 * Tipos de dominio del centro de estética.
 * Todo el resto de la app se apoya en estas formas: cuando reemplacemos los
 * datos mock por una API real, los componentes no se tocan.
 */

/** Categorías con las que agrupamos servicios en la landing y en el buscador. */
export type CategoriaServicio =
  | 'facial'
  | 'corporal'
  | 'depilacion'
  | 'manos-pies'
  | 'pestanas-cejas'
  | 'masajes'

export interface Servicio {
  id: string
  slug: string
  nombre: string
  categoria: CategoriaServicio
  descripcion: string
  /** Duración del turno en minutos. Define cuántos slots consume en la agenda. */
  duracionMin: number
  /** Precio en ARS. `null` = "a consultar" (ej. tratamientos personalizados). */
  precio: number | null
  imagen: string
  destacado: boolean
}

/** Día de la semana, 0 = domingo … 6 = sábado (igual que `Date.getDay()`). */
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** Tramo de trabajo dentro de un día, en formato "HH:mm". */
export interface FranjaHoraria {
  desde: string
  hasta: string
}

/** Horario semanal: para cada día, los tramos en los que se atiende. */
export type HorarioSemanal = Partial<Record<DiaSemana, FranjaHoraria[]>>

export interface Profesional {
  id: string
  slug: string
  nombre: string
  rol: string
  bio: string
  foto: string
  /** IDs de `Servicio` que esta profesional realiza. */
  serviciosIds: string[]
  horario: HorarioSemanal
  /** Fechas "YYYY-MM-DD" en las que no atiende (vacaciones, franco). */
  ausencias: string[]
  redes?: {
    instagram?: string
    whatsapp?: string
  }
}

/**
 * Cómo se presenta un trabajo en la galería.
 *
 * - `simple`: una foto del resultado, sin comparación.
 * - `collage`: una sola pieza que ya trae el antes y el después juntos. Es lo
 *   más fácil de conseguir y lo que se publica normalmente en redes.
 * - `comparador`: dos fotos y un botón para alternar. Comunica mejor que el
 *   collage —se ve el cambio sobre el mismo encuadre, sin trucos de montaje—
 *   pero exige material propio tomado con esa intención.
 */
export type FormatoTrabajo = 'simple' | 'collage' | 'comparador'

interface TrabajoBase {
  id: string
  titulo: string
  categoria: CategoriaServicio
  /** Imagen principal. En `collage`, la pieza completa con ambos momentos. */
  imagen: string
  profesionalId: string
  servicioId: string
  descripcion?: string
}

/**
 * `imagenAntes` existe exactamente cuando el formato es `comparador`: el tipo
 * impide declarar un comparador sin foto previa, o una foto previa suelta que
 * nadie va a mostrar.
 */
export type Trabajo =
  | (TrabajoBase & { formato: 'simple' | 'collage' })
  | (TrabajoBase & { formato: 'comparador'; imagenAntes: string })

export interface Testimonio {
  id: string
  nombre: string
  texto: string
  /** Puntaje de 1 a 5. */
  puntaje: number
  servicioId?: string
  fecha: string
}

/** Estados por los que pasa un turno. */
export type EstadoTurno = 'pendiente' | 'confirmado' | 'cancelado' | 'completado'

export interface Turno {
  id: string
  servicioId: string
  profesionalId: string
  /** Inicio del turno en ISO 8601. */
  inicio: string
  /** Fin calculado a partir de `Servicio.duracionMin`. */
  fin: string
  estado: EstadoTurno
  cliente: DatosCliente
  notas?: string
  creadoEn: string
}

export interface DatosCliente {
  nombre: string
  telefono: string
  email: string
}

/** Un hueco concreto ofrecido al elegir horario. */
export interface SlotDisponible {
  /** Inicio del slot en ISO 8601. */
  inicio: string
  /** "HH:mm", ya listo para mostrar. */
  etiqueta: string
  profesionalId: string
}

/** Datos que el wizard va acumulando paso a paso. */
export interface BorradorReserva {
  servicioId: string | null
  /** `null` = "cualquier profesional disponible". */
  profesionalId: string | null
  /** Fecha elegida en formato "YYYY-MM-DD". */
  fecha: string | null
  /** Slot elegido, en ISO 8601. */
  inicio: string | null
  cliente: DatosCliente | null
  notas?: string
}

/** Ficha del negocio: alimenta el footer, el mapa, el SEO y el JSON-LD. */
export interface Negocio {
  nombre: string
  slogan: string
  descripcion: string
  telefono: string
  whatsapp: string
  email: string
  direccion: {
    calle: string
    localidad: string
    provincia: string
    codigoPostal: string
    pais: string
  }
  geo: { lat: number; lng: number }
  horario: HorarioSemanal
  redes: {
    instagram?: string
    facebook?: string
    tiktok?: string
  }
  /** URL canónica del sitio, sin barra final. Se usa en canonical y sitemap. */
  url: string
}
