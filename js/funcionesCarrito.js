
import { guardarCarrito, obtenerCarrito, vaciarCarritoStorage } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();

    const productoExistente = carrito.find(item => item.id === producto.id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
        id: producto.id,
        titulo: producto.title,
        precio: producto.price,
        imagen: producto.image,
        cantidad: 1
       });
    }

    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("¡Producto agregado al carrito!");
};

// Eliminar un producto del carrito
export const eliminarProducto = (id) => {
    const carrito = obtenerCarrito();

    const nuevoCarrito = carrito.filter(producto => producto.id !== id);

    guardarCarrito(nuevoCarrito);
    actualizarContador(nuevoCarrito);

    return nuevoCarrito;
};

// Vaciar todo el carrito
export const vaciarCarrito = () => {
    vaciarCarritoStorage();
    actualizarContador([]);
};
// Modificar la cantidad de un producto
export const modificarCantidad = (id, cantidad) => {
    const carrito = obtenerCarrito();

    const producto = carrito.find(item => item.id === id);

    if (producto) {
        producto.cantidad = cantidad;
    }

    guardarCarrito(carrito);
    actualizarContador(carrito);

    return carrito;
};
