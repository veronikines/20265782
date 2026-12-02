
export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");

    if (contador) {
        const totalProductos = carrito.reduce((total, producto) => {
            return total + (producto.cantidad || 1);
        }, 0);

        contador.textContent = totalProductos;
    }
};

export const mostrarMensaje = (texto) => {
    alert(texto);
};
