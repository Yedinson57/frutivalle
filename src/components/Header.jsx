// (Componente Estatico)
// Header.jsx, Encabezado de nuestro aplicativo, muestra el logo, nombre de la tienda y un contador del carrito.

// useEffect para un "efecto secundario": cambiar el título
//  de la pestaña del navegador cada vez que cambia el carrito.
import { useEffect } from 'react';
// useNavigate para navegar entre enlaces sin actualziar toda la página
import { useNavigate } from 'react-router-dom';

// Importamos la Imagen para nuestro logo
import logo from '../assets/logo_frut.jpg';

// Importamos useCarritoStore desde la carpeta store
import { useCarritoStore } from '../store/useCarritoStore.js';

function Header() {
    const navigate = useNavigate();

    // Calculamos el TOTAL de unidades del carrito.
    // Devuelve un número, así el Header solo se vuelve a pintar cuando ese número cambia.
    const totalUnidades = useCarritoStore((state) =>
        state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
    );

    // useEffect: se ejecuta después de pintar y cada vez que
    // "totalUnidades" cambie (está en el arreglo de dependencias).
    useEffect(() => {
        document.title =
            totalUnidades > 0 ? `(${totalUnidades}) (n) Evidencia final` : '(n) Evidencia final';
    }, [totalUnidades]);

    return (
        <header className="header">
            {/* Titulo. Logo y Lema de la tienda */}
            <div className="header__marca">
                <img src={logo} alt="Logo de FrutiValle" className="header__logo" />
                <div>
                    <h1 className="header__titulo">FrutiValle</h1>
                    <p className="header__lema">Mercado en Linea Creado con REACT</p>
                </div>
            </div>

            {/* Botón del carrito: navega a /compras y muestra el contador */}
            <button
                type="button"
                className="header__carrito"
                onClick={() => navigate('/compras')}
                aria-label={`Ver carrito, ${totalUnidades} productos`}
            >
                🛒
                {/* Solo mostramos la burbuja si hay productos */}
                {totalUnidades > 0 && (
                    <span className="header__burbuja">{totalUnidades}</span>
                )}
            </button>
        </header>
    );
}

export default Header;
