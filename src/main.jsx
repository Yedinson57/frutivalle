// main.jsx o punto de entrada
// Se crea la raiz de React dentro de <div id="root"> (index.html).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Luego se envuelve la app con <BrowserRouter> para habilitar las rutas.
import { BrowserRouter } from 'react-router-dom';

// Importamos App.jsx
import App from './App.jsx';
// Importamos los estilos globales.
import './index.css';

createRoot(document.getElementById('root')).render(
  // StrictMode: en desarrollo ejecuta los efectos 2 veces para ayudarnos a detectar errores.
  <StrictMode>
    {/* BrowserRouter usa la URL del navegador (historial) para saber
        qué componente mostrar. Todo lo que use rutas debe ir dentro. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);