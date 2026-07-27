import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImagenProps {
  src: string
  alt: string
  className?: string
  /** Proporción del hueco: evita saltos de layout mientras carga. */
  ratio?: 'cuadrado' | 'retrato' | 'paisaje' | 'ancho'
  /** La imagen visible al cargar la página no debe diferirse. */
  prioridad?: boolean
  /** Acerca la foto al pasar el cursor. Requiere `group` en un ancestro. */
  zoomAlHover?: boolean
}

const RATIOS = {
  cuadrado: 'aspect-square',
  retrato: 'aspect-[3/4]',
  paisaje: 'aspect-[4/3]',
  ancho: 'aspect-[16/9]',
} as const

/**
 * Imagen con hueco reservado y fallback.
 *
 * Mientras no existan las fotos reales muestra un marcador con el texto alt, así
 * la maqueta se puede revisar completa sin assets. Al reemplazar los archivos en
 * `public/img/` funciona sin tocar nada.
 */
export function Imagen({
  src,
  alt,
  className,
  ratio = 'paisaje',
  prioridad = false,
  zoomAlHover = false,
}: ImagenProps) {
  const [fallo, setFallo] = useState(false)

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-papel-alt',
        RATIOS[ratio],
        className,
      )}
    >
      {fallo ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-tinta-suave">
          <ImageIcon size={24} aria-hidden="true" />
          <span className="text-xs text-balance">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={prioridad ? 'eager' : 'lazy'}
          decoding={prioridad ? 'sync' : 'async'}
          fetchPriority={prioridad ? 'high' : 'auto'}
          onError={() => setFallo(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover',
            // `zoom-hover` está definida en index.css: transición larga, para
            // que el acercamiento se lea intencional y no como un salto.
            zoomAlHover && 'zoom-hover',
          )}
        />
      )}
    </div>
  )
}
