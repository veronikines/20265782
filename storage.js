
const KEY = "carrito";

// Recuperar el carrito
export const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem(KEY)) || [];
};

// Guardar el carrito
export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY, JSON.stringify(carrito));
};

// Vaciar el carrito
export const vaciarCarritoStorage = () => {
    localStorage.removeItem(KEY);
};
