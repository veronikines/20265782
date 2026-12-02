
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

console.log("¡LOQUEPINT3D está funcionando!");

let carrito = obtenerCarrito();

actualizarContador(carrito);

// Productos originales de LOQUEPINT3D
const productosOriginales = [
    {
        id: 101,
        title: "Llavero personalizado",
        price: 3000,
        image: "img/llavero.jpeg"
    },
    {
        id: 102,
        title: "Maceta decorativa",
        price: 20000,
        image: "img/macetaface.jpeg"
    },
    {
        id: 103,
        title: "Figura personalizada",
        price: 12000,
        image: "img/figura.jpeg"
    }
];

// Botones de los productos originales

// Productos de la colección Navidad 2026
const productosNavidad = [
    {
        id: 201,
        title: "Papá Noel mini",
        price: 7000,
        image: "img/papanoelnav.jpeg"
    },
    {
        id: 202,
        title: "Jesús mini",
        price: 7000,
        image: "img/jesusnav.jpeg"
    },
    {
        id: 203,
        title: "Arbolito de Navidad",
        price: 5000,
        image: "img/arbolitonav.jpeg"
    },
    {
        id: 204,
        title: "Gatito con gorrita",
        price: 7000,
        image: "img/gatitonav.jpeg"
    },
    {
        id: 205,
        title: "Reno",
        price: 8000,
        image: "img/renonav.jpeg"
    },
    {
        id: 206,
        title: "Muñeco de nieve",
        price: 7000,
        image: "img/munecodenievenav.jpeg"
    },
    {
        id: 207,
        title: "Osito con gorrito",
        price: 7000,
        image: "img/ositonav.jpeg"
    }
];

const botones = document.querySelectorAll(".agregar-carrito");

botones.forEach((boton, indice) => {
    boton.addEventListener("click", function() {
        agregarAlCarrito(productosOriginales[indice]);
    });
});


 // Mostrar los productos de Navidad
const contenedorNavidad = document.getElementById("productos-navidad-container");

if (contenedorNavidad) {

    productosNavidad.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto");

        const imagen = document.createElement("img");
        imagen.src = producto.image;
        imagen.alt = producto.title;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        const descripcion = document.createElement("p");

        if (producto.id === 205) {
            descripcion.textContent = "Adorno navideño impreso en PLA - 9 cm";
        } else {
            descripcion.textContent = "Adorno navideño impreso en PLA - 7 cm";
        }

        const precio = document.createElement("p");
        precio.textContent = "Precio: $" + producto.price;

        const boton = document.createElement("button");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", function() {
            agregarAlCarrito(producto);
        });

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(descripcion);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(boton);

        contenedorNavidad.appendChild(tarjeta);
    });
}
