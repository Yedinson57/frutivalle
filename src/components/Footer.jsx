// (Componente Estatico)
// Footer.jsx, pie de página de nuestro aplicativo
// Solo muestra información y calcula el año actual mediante JavaScript.

function Footer() {
    const anio = new Date().getFullYear();

    return (
        <footer className="footer">
            {/* Footer con el nombre completo, ficha y Apis usadas */}
            <p>
                © {anio} Yedinson Ortiz Pino, Ficha 3223899
            </p>
            <p className="footer__apis">
                Datos de prueba:{' '}
                <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
                    FakeStoreAPI
                </a>{' '}
                y{' '}
                <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
                    DummyJSON
                </a>
            </p>
        </footer>
    );
}

export default Footer;
