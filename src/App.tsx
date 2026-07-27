import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { META_RUTAS } from '@/routes-meta'
import Home from '@/pages/Home'
import Servicios from '@/pages/Servicios'
import Equipo from '@/pages/Equipo'
import Trabajos from '@/pages/Trabajos'
import Reservar from '@/pages/Reservar'
import NoEncontrado from '@/pages/NoEncontrado'

/**
 * Rutas de la app.
 *
 * Sin lazy loading a propósito: el sitio entero pesa poco y prerenderizamos
 * cada ruta, así que partirlo solo agregaría saltos al navegar.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={META_RUTAS.home.path} element={<Home />} />
        <Route path={META_RUTAS.servicios.path} element={<Servicios />} />
        <Route path={META_RUTAS.equipo.path} element={<Equipo />} />
        <Route path={META_RUTAS.trabajos.path} element={<Trabajos />} />
        <Route path={META_RUTAS.reservar.path} element={<Reservar />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
