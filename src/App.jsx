import React from 'react'

// Importamos Routes y Route desde react-router-dom
import { Routes, Route } from 'react-router-dom'

// Importo el Layout (Estructura general del aplicativo)
import Layout from './Layouts/Layout.jsx'

// Las dos secciones cada una con su respectivo Outlet
import SectionCatalogo from './sections/SectionCatalogo'
import SectionCompras from './sections/SectionCompras'

// Paginas (Vistas que se cargan dentro del Outlet)
import Inicio from './pages/Inicio'
import ProductosFetch from './pages/ProductosFetch'
import ProductosAxios from './pages/ProductosAxios'
import Carrito from './pages/Carrito'
import Resumen from './pages/Resumen'
import NoEncontrado from './pages/NoEncontrado'

const App = () => {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route index element={<Inicio />} />

        {/* Sección 1: para el catálogo */}
        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        {/* Sección 2: para las compras */}
        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>

        {/* Cualquier otra URL que no exista */}
        <Route path="*" element={<NoEncontrado />} />

      </Route>
    </Routes>
  )
}

export default App
