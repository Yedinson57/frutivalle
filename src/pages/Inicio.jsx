// Inicio.jsx, es nuestra página de bienvenida (la ruta "/")
// Es una página estática con imágenes de las dos secciones.

// Usa useNavigate en los botones para ir a cada sección.
import { useNavigate } from 'react-router-dom';

// Imagenes para el banner de bienvenida
import bannerVitrina from '../assets/img1.jpg';
import bannerPedidos from '../assets/img2.jpg';

function Inicio() {
    const navigate = useNavigate();

    return (
        <div className="inicio">
            <h2 className="inicio__titulo">Bienvenido a FrutiValle</h2>
            <p className="inicio__texto">
                Explora productos reales traídos desde APIs libres, agrégalos a tu
                carrito y revisa tu pedido.
            </p>

            <div className="inicio__tarjetas">
                {/* Tarjeta de la Section 1 */}
                <article className="tarjeta-inicio">
                    <img src={bannerVitrina} alt="Vista previa de la Vitrina" />
                    <h3>Vitrina</h3>
                    <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p>
                    <button
                        type="button"
                        className="btn btn--primario"
                        onClick={() => navigate('/catalogo')}
                    >
                        Ver catálogo
                    </button>
                </article>

                {/* Tarjeta de la Section 2 */}
                <article className="tarjeta-inicio">
                    <img src={bannerPedidos} alt="Vista previa del carrito" />
                    <h3>Mis compras</h3>
                    <p>Carrito global con Zustand: agregar, sumar, restar y eliminar.</p>
                    <button
                        type="button"
                        className="btn btn--secundario"
                        onClick={() => navigate('/compras')}
                    >
                        Ir al carrito
                    </button>
                </article>
            </div>
        </div>
    );
}

export default Inicio;
