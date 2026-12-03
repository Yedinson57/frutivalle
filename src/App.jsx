import React from 'react'

// Importamos Routes y Route desde react-router-dom
import { Routes, Route } from 'react-router-dom'

// Importo el Layout (Estructura general del aplicativo)
import Layout from './Layouts/Layout'

// Paginas (Vistas que se cargan dentro del Outlet)
import Inicio from './pages/Inicio'

const App = () => {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route index element={<Inicio />} />
      </Route>
    </Routes>
  )
}

export default App
