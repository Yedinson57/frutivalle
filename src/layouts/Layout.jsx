// Layout.jsx, Es la estructura general de nuestro aplicativo

// Importamos Outlet, que es el "hueco" en el cual react Router
//  Pinta la ruta hija activa
import { Outlet } from 'react-router-dom';

// Importo Header, Navbar y Footer que son componentes estáticos, es decir, siempre se ven.
import Header from '../components/Header.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Layout() {
    return (
        <div className="app">
            <Header />
            <Navbar />
            {/* Contenido que cambia según la URL */}
            <main className="contenido">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;
