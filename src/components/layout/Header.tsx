import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NEGOCIO } from '@/data/negocio'
import { META_RUTAS, NAVEGACION } from '@/routes-meta'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ProgresoScroll } from '@/components/ProgresoScroll'
import { cn } from '@/lib/utils'

export function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { pathname } = useLocation()

  // Cambiar de ruta con el menú abierto dejaría el panel tapando la página nueva.
  useEffect(() => {
    setMenuAbierto(false)
  }, [pathname])

  // Con el panel móvil abierto, el fondo no debe scrollear.
  useEffect(() => {
    if (!menuAbierto) return
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previo
    }
  }, [menuAbierto])

  useEffect(() => {
    if (!menuAbierto) return
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuAbierto(false)
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [menuAbierto])

  return (
    <header className="sticky top-0 z-50 border-b border-borde bg-papel/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link to="/" className="focus-anillo rounded-suave font-display text-xl sm:text-2xl">
          {NEGOCIO.nombre}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {NAVEGACION.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'focus-anillo rounded-suave text-sm transition-colors hover:text-marca-700',
                  isActive ? 'text-marca-700' : 'text-tinta-suave',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            to={META_RUTAS.reservar.path}
            tamano="sm"
            className="hidden sm:inline-flex"
          >
            Reservar turno
          </ButtonLink>

          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            className="focus-anillo rounded-suave p-2 md:hidden"
          >
            {menuAbierto ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {menuAbierto && (
        <div id="menu-movil" className="border-t border-borde bg-papel md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAVEGACION.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className="focus-anillo rounded-suave px-2 py-3 text-lg"
              >
                {item.label}
              </NavLink>
            ))}
            <ButtonLink to={META_RUTAS.reservar.path} className="mt-3">
              Reservar turno
            </ButtonLink>
          </Container>
        </div>
      )}

      <ProgresoScroll />
    </header>
  )
}
