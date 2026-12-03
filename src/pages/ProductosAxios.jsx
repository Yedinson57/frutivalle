// ProductosAxios.jsx — CONSUMO DE API CON AXIOS
// Ruta: /catalogo/axios (hija de SectionCatalogo)
// API libre: DummyJSON -> https://dummyjson.com/products

import { useState, useEffect } from 'react';
import axios from 'axios';

import {
  apiDummy,
  normalizarProducto,
  PRODUCTOS_GROCERIES_ENDPOINT,
} from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const CATEGORIAS = [
  { valor: 'todas', texto: 'Todas' },
  { valor: 'frutas', texto: 'Frutas' },
  { valor: 'abarrotes', texto: 'Abarrotes' },
];

function ProductosAxios() {
  // Estados locales
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [categoria, setCategoria] = useState('todas');

  // Estado global (Zustand)
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  // Cargamos solo la categoría de abarrotes de DummyJSON; incluye frutas
  // que se clasifican localmente para ofrecer ambos filtros en español.
  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);

        const respuesta = await apiDummy.get(PRODUCTOS_GROCERIES_ENDPOINT, {
          signal: controlador.signal,
        });

        setProductos(respuesta.data.products.map(normalizarProducto));
        setError(null);
      } catch (err) {
        // axios.isCancel detecta peticiones canceladas
        if (!axios.isCancel(err)) {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    cargarProductos();

    // Limpieza: si la categoría cambia rápido, cancelamos la anterior
    return () => controlador.abort();
  }, []);

  const productosFiltrados =
    categoria === 'todas'
      ? productos
      : productos.filter((producto) => producto.categoria.toLowerCase() === categoria);

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>

        {/* Select CONTROLADO: al cambiar, se dispara el useEffect */}
        <select
          className="buscador"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          aria-label="Filtrar por categoría"
        >
          {CATEGORIAS.map((c) => (
            <option key={c.valor} value={c.valor}>
              {c.texto}
            </option>
          ))}
        </select>
      </div>

      {/* Render condicional con operadores ternarios */}
      {cargando ? (
        <div className="estado estado--cargando">
          <span className="spinner" aria-hidden="true"></span>
          Cargando productos con Axios...
        </div>
      ) : error ? (
        <div className="estado estado--error">⚠️ {error}</div>
      ) : productosFiltrados.length === 0 ? (
        <p className="estado">No hay productos en esta categoría.</p>
      ) : (
        <div className="grilla">
          {productosFiltrados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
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

export default ProductosAxios;
