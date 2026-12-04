
import { agregarAlCarrito } from "./funcionesCarrito.js";

// Lista de productos
const productos = [
    {
        id: 101,
        title: "Llavero personalizado",
        price: 3000,
        image: "../img/llavero.jpeg"
    },
    {
        id: 102,
        title: "Maceta decorativa",
        price: 20000,
        image: "../img/macetaface.jpeg"
    },
    {
        id: 103,
        title: "Figura personalizada",
        price: 12000,
        image: "../img/figura.jpeg"
    },
    {
        id: 201,
        title: "Papá Noel mini",
        price: 7000,
        image: "../img/papanoelnav.jpeg"
    },
    {
        id: 202,
        title: "Jesús mini",
        price: 7000,
        image: "../img/jesusnav.jpeg"
    },
    {
        id: 203,
        title: "Arbolito de Navidad",
        price: 5000,
        image: "../img/arbolitonav.jpeg"
    },
    {
        id: 204,
        title: "Gatito con gorrita",
        price: 7000,
        image: "../img/gatitonav.jpeg"
    },
    {
        id: 205,
        title: "Reno",
        price: 8000,
        image: "../img/renonav.jpeg"
    },
    {
        id: 206,
        title: "Muñeco de nieve",
        price: 7000,
        image: "../img/munecodenievenav.jpeg"
    },
    {
        id: 207,
        title: "Osito con gorrito",
        price: 7000,
        image: "../img/ositonav.jpeg"
    }
];

// Buscar los botones para agregar productos al carrito
const botones = document.querySelectorAll(".agregar-carrito");

botones.forEach(boton => {

    boton.addEventListener("click", function() {

        const idProducto = Number(boton.dataset.id);

        const productoEncontrado = productos.find(producto => producto.id === idProducto);

        if (productoEncontrado) {
            agregarAlCarrito(productoEncontrado);
        }

    });

});

// PRODUCTOS OBTENIDOS DESDE UNA API REST

const contenedorAPI = document.getElementById("productos-container");

const cargarProductosAPI = async () => {

    try {
        const respuesta = await fetch("https://fakestoreapi.com/products?limit=4");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos");
        }

        const productosAPI = await respuesta.json();

        contenedorAPI.innerHTML = "";

        productosAPI.forEach(producto => {

            const tarjeta = document.createElement("article");
            tarjeta.classList.add("producto-api");

            const imagen = document.createElement("img");
            imagen.src = producto.image;
            imagen.alt = producto.title;

            const titulo = document.createElement("h3");
            titulo.textContent = producto.title;

            const precio = document.createElement("p");
            precio.textContent = "Precio de referencia: USD $" + producto.price.toFixed(2);

            tarjeta.appendChild(imagen);
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(precio);

            contenedorAPI.appendChild(tarjeta);
        });

    } catch (error) {
        contenedorAPI.textContent = "No se pudieron cargar los productos. Intentá nuevamente más tarde.";
        console.error("Error:", error);
    }
};

if (contenedorAPI) {
    cargarProductosAPI();
}
