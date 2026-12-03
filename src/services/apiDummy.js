// apiDummy.js, es una instancia de Axios
// axios.create() crea un "cliente" con configuración reutilizable:
// así no repetimos la URL base en cada petición.

import axios from 'axios';

// API libre usada: DummyJSON (https://dummyjson.com), no requiere registro ni token
export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, // si tarda más de 10 s, Axios lanza un error
});

export const PRODUCTOS_GROCERIES_ENDPOINT =
  '/products/category/groceries?limit=100';
export const PRODUCTOS_GROCERIES_URL =
  `${apiDummy.defaults.baseURL}${PRODUCTOS_GROCERIES_ENDPOINT}`;

const FRUTAS = new Set(['apple', 'kiwi', 'lemon', 'mulberry', 'strawberry']);

export function normalizarProducto(producto) {
  return {
    id: `dj-${producto.id}`,
    titulo: producto.title,
    precio: producto.price,
    imagen: producto.thumbnail,
    categoria: FRUTAS.has(producto.title.toLowerCase()) ? 'Frutas' : 'Abarrotes',
  };
}
