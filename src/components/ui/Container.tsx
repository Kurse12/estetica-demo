import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: ElementType
  /** `ancho` da más aire en secciones de galería. */
  size?: 'normal' | 'ancho' | 'angosto'
}

const ANCHOS = {
  angosto: 'max-w-3xl',
  normal: 'max-w-6xl',
  ancho: 'max-w-7xl',
} as const

export function Container({
  children,
  className,
  as: Tag = 'div',
  size = 'normal',
}: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full px-5 sm:px-8', ANCHOS[size], className)}>
      {children}
    </Tag>
  )
}
