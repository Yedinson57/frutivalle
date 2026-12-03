// ProductosFetch.jsx, Consumo de API con Fetch
// Ruta: /catalogo (index de SectionCatalogo)

// useState  : guardar productos, estado de carga, error y búsqueda.
// useEffect : pedir los datos UNA sola vez al montar el componente.
import { useState, useEffect } from 'react';

// useCarritoStore (Zustand): agregar productos al carrito global.
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

import {
  normalizarProducto,
  PRODUCTOS_GROCERIES_URL,
} from '../services/apiDummy.js';

const CATEGORIAS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'frutas', texto: 'Frutas' },
  { valor: 'abarrotes', texto: 'Abarrotes' },
];

function ProductosFetch() {
  // Estados locales
  const [productos, setProductos] = useState([]); // datos de la API
  const [cargando, setCargando] = useState(true); // ¿está cargando?
  const [error, setError] = useState(null); // mensaje de error
  const [busqueda, setBusqueda] = useState(''); // texto del buscador
  const [categoria, setCategoria] = useState('todas');

  // Estado global (zustand)
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  // Egecto: Petición a la Api
  // El arreglo vacío [] significa: "ejecútalo solo al montar".
  useEffect(() => {
    // AbortController permite CANCELAR la petición si el usuario
    //  cambia de página antes de que lleguen los datos.
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);

        // Hacemos la petición
        const respuesta = await fetch(PRODUCTOS_GROCERIES_URL, {
          signal: controlador.signal,
        });

        // fetch NO lanza error con 404/500: hay que revisarlo a mano
        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        // Convertimos el cuerpo de la respuesta a JSON
        const datos = await respuesta.json();

        setProductos(datos.products.map(normalizarProducto));
        setError(null);
      } catch (err) {
        // Si fue una cancelación, no es un error real
        if (err.name !== 'AbortError') {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        // Solo apagamos el "cargando" si la petición no fue cancelada
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarProductos();

    // FUNCIÓN DE LIMPIEZA: se ejecuta al desmontar el componente
    return () => controlador.abort();
  }, []);

  // Filtro buscador
  // No necesita otro estado: se calcula en cada render.
  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      categoria === 'todas' || producto.categoria.toLowerCase() === categoria;
    return (
      coincideCategoria &&
      producto.titulo.toLowerCase().includes(busqueda.toLowerCase())
    );
  });

  // Render condicional
  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando productos con fetch...
      </div>
    );
  }

  if (error) {
    return <div className="estado estado--error">⚠️ {error}</div>;
  }

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta">fetch</span>
        </h2>

        {/* Input CONTROLADO: su valor vive en el estado "busqueda" */}
        <div className="catalogo__filtros">
          <input
            type="search"
            className="buscador"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <select
            className="buscador"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            aria-label="Filtrar por categoría"
          >
            {CATEGORIAS.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.texto}
              </option>
            ))}
          </select>
        </div>
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="estado">No hay productos que coincidan con "{busqueda}".</p>
      ) : (
        <div className="grilla">
          {/* Pintamos cada producto directamente aquí */}
          {productosFiltrados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>

              {/* Acción de Zustand: agregar al carrito global */}
              <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
              >
                Agregar al carrito
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductosFetch;
