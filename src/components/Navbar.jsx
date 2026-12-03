// (Componente Estatico)
// Navbar.jsx, barra de navegación de nuestro aplicativo
// 4 botones que cambian de ruta usando el hook useNavigate.

import { useNavigate, useLocation } from 'react-router-dom';

// Arreglo de configuración para no repetir 4 veces el mismo botón
//  - exacta: true  -> activo solo si la URL es exactamente esa ruta
//  - exacta: false -> activo también en sus sub-rutas (/catalogo/axios)
const BOTONES = [
    { texto: 'Inicio', icono: '🏠', ruta: '/', exacta: true },
    { texto: 'catalogo', icono: '🍎', ruta: '/catalogo', exacta: false },
    { texto: 'Mi canasta', icono: '🛒', ruta: '/canasta', exacta: true },
    { texto: 'Mi pedido', icono: '🧾', ruta: '/canasta/resumen', exacta: true },
];

function Navbar() {
    // función para cambiar de ruta
    const navigate = useNavigate();
    // useLocation nos dice en qué URL estamos para marcar el botón
    //  activo con una clase CSS (estado visual "activo").
    const { pathname } = useLocation(); // URL actual, ej: "/catalogo/axios"

    // Decide si un botón debe verse como "activo"
    const estaActivo = (boton) =>
        boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

    return (
        <nav className="navbar" aria-label="Navegación principal">
            {BOTONES.map((boton) => (
                <button
                    key={boton.ruta}
                    type="button"
                    // Clase base + clase de estado activo
                    className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
                    onClick={() => navigate(boton.ruta)}
                >
                    <span aria-hidden="true">{boton.icono}</span> {boton.texto}
                </button>
            ))}
        </nav>
    );
}

export default Navbar;
