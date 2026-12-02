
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
