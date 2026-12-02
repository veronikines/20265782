
import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const contenedorCarrito = document.getElementById("carrito-container");
const totalCarrito = document.getElementById("total-carrito");
const botonVaciar = document.getElementById("vaciar-carrito");

// Mostrar los productos del carrito
const mostrarCarrito = () => {

    const carrito = obtenerCarrito();

    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {
        contenedorCarrito.textContent = "Tu carrito está vacío.";
        totalCarrito.textContent = "";
        actualizarContador(carrito);
        return;
    }

    let total = 0;

    carrito.forEach(producto => {

        const tarjeta = document.createElement("div");

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.titulo;
        imagen.width = 120;

const nombre = document.createElement("h3");
nombre.textContent = producto.titulo;

        const precio = document.createElement("p");
        precio.textContent = "Precio: $" + producto.precio;

        const cantidad = document.createElement("p");
        cantidad.textContent = "Cantidad: " + producto.cantidad;

        const subtotal = producto.precio * producto.cantidad;
        total = total + subtotal;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
            mostrarCarrito();
        });

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(cantidad);
        tarjeta.appendChild(botonEliminar);

        contenedorCarrito.appendChild(tarjeta);
    });

    totalCarrito.textContent = "Total: $" + total;

    actualizarContador(carrito);
};

// Vaciar el carrito completo
botonVaciar.addEventListener("click", () => {
    vaciarCarrito();
    mostrarCarrito();
});

// Mostrar el carrito al cargar la página
mostrarCarrito();
