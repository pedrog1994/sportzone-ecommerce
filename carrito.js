const productos = [
    {
        id: 1,
        nombre: "Camiseta Deportiva",
        precio: 80000,
        imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 2,
        nombre: "Tenis Running",
        precio: 250000,
        imagen: "https://images.unsplash.com/photo-1547941126-3d5322b218b0?w=400"
    },
    {
        id: 3,
        nombre: "Pantaloneta Pro",
        precio: 95000,
        imagen: "https://images.unsplash.com/photo-1709043161250-d1333679363b?w=400"
    },
    {
        id: 4,
        nombre: "Sudadera Training",
        precio: 180000,
        imagen: "https://images.unsplash.com/photo-1628068565767-1b89025c9483?w=400"
    }
];



let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedor = document.getElementById("carritoContenido");

function mostrarCarrito() {
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="carrito-vacio">
                <p>🛒 Tu carrito está vacío</p>
                <a href="index.html">Volver a la tienda</a>
            </div>
        `;
        actualizarTotal();
        return;
    }

    carrito.forEach(item => {
        const producto = productos.find(p => p.id === item.id);
        if (!producto) return;

        const div = document.createElement("div");
        div.classList.add("item-carrito");

        div.innerHTML = `
            <div class="item-info">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div class="detalle">
                    <h4>${producto.nombre}</h4>
                    <p class="precio">$${producto.precio.toLocaleString()}</p>
                </div>
            </div>

            <div class="controles">
                <button onclick="cambiarCantidad(${item.id}, -1)">−</button>
                <span class="cantidad">${item.cantidad}</span>
                <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                <button class="btn-eliminar" onclick="eliminar(${item.id})">🗑</button>
            </div>
        `;

        contenedor.appendChild(div);
    });

    actualizarTotal();
}


function cambiarCantidad(id, cambio) {
    const item = carrito.find(p => p.id === id);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function eliminar(id) {
    carrito = carrito.filter(p => p.id !== id);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function actualizarTotal() {

    const subtotal = carrito.reduce((acc, item) => {

        const id = typeof item === "number" ? item : item.id;
        const cantidad = typeof item === "number" ? 1 : item.cantidad;

        const producto = productos.find(p => p.id === id);

        if (!producto) return acc; // evita error

        return acc + (producto.precio * cantidad);

    }, 0);

    const iva = subtotal * 0.19;
    const totalFinal = subtotal + iva;

    document.getElementById("subtotal").textContent = subtotal.toLocaleString();
    document.getElementById("iva").textContent = iva.toLocaleString();
    document.getElementById("totalFinal").textContent = totalFinal.toLocaleString();
}



function finalizarCompra() {
    alert("Compra realizada con éxito 🎉");
    localStorage.removeItem("carrito");
    carrito = [];
    mostrarCarrito();
}

mostrarCarrito();

function procesarPago() {

    const nombre = document.getElementById("nombreCliente").value;
    const email = document.getElementById("emailCliente").value;
    const direccion = document.getElementById("direccionCliente").value;

    const tarjeta = document.getElementById("numeroTarjeta").value;

    if (!nombre || !email || !direccion || !tarjeta) {
        alert("Por favor completa todos los datos");
        return;
    }

    alert("Pago procesado con éxito 🎉\nGracias por tu compra " + nombre);

    localStorage.removeItem("carrito");
    carrito = [];
    mostrarCarrito();
}

