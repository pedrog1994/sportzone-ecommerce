const productos = [
    {
        id: 1,
        nombre: "Camiseta Deportiva",
        precio: 80000,
        categoria: "ropa",
        imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        id: 2,
        nombre: "Tenis Running",
        precio: 250000,
        categoria: "calzado",
        imagen: "https://images.unsplash.com/photo-1547941126-3d5322b218b0?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        nombre: "Pantaloneta Pro",
        precio: 95000,
        categoria: "ropa",
        imagen: "https://plus.unsplash.com/premium_photo-1709043161250-d1333679363b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        nombre: "Sudadera Training",
        precio: 180000,
        categoria: "ropa",
        imagen: "https://images.unsplash.com/photo-1628068565767-1b89025c9483?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];


const listaProductos = document.getElementById("listaProductos");
const contadorCarrito = document.getElementById("contadorCarrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarProductos(filtro = "todos") {
    listaProductos.innerHTML = "";

    const productosFiltrados = filtro === "todos"
        ? productos
        : productos.filter(p => p.categoria === filtro);

    productosFiltrados.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio.toLocaleString()}</p>
            <button onclick="agregarAlCarrito(${producto.id})">
                Agregar al carrito
            </button>
        `;

        listaProductos.appendChild(card);
    });
}


function agregarAlCarrito(id) {

    const productoCard = event.target.closest(".card");
    const imagen = productoCard.querySelector("img");
    const iconoCarrito = document.getElementById("iconoCarrito");

    animarAlCarrito(imagen, iconoCarrito);

    const itemExistente = carrito.find(p => p.id === id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ id: id, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    actualizarCarritoVisual();
}




function actualizarContador() {
    contadorCarrito.textContent = carrito.length;
}

mostrarProductos();
actualizarContador();

function toggleCarrito() {
    const panel = document.getElementById("carritoPanel");
    panel.style.display = panel.style.display === "block" ? "none" : "block";
}

function actualizarCarritoVisual() {
    const lista = document.getElementById("listaCarrito");
    lista.innerHTML = "";

    carrito.forEach(item => {

        // Soporte para formato viejo (solo número)
        const id = typeof item === "number" ? item : item.id;
        const cantidad = typeof item === "number" ? 1 : item.cantidad;

        const producto = productos.find(p => p.id === id);

        if (!producto) return; // Evita que explote

        const li = document.createElement("li");
        li.innerHTML = `
            ${producto.nombre} x${cantidad}
            <button onclick="eliminarDelCarrito(${id})">❌</button>
        `;

        lista.appendChild(li);
    });

    actualizarTotal();
}

actualizarCarritoVisual();

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    actualizarCarritoVisual();
}

function actualizarTotal() {
    const totalElemento = document.getElementById("totalCarrito");

    const total = carrito.reduce((acc, item) => {

        const id = typeof item === "number" ? item : item.id;
        const cantidad = typeof item === "number" ? 1 : item.cantidad;

        const producto = productos.find(p => p.id === id);

        if (!producto) return acc;

        return acc + (producto.precio * cantidad);

    }, 0);

    totalElemento.textContent = total.toLocaleString();
}


function navegar(seccionId) {
    const seccion = document.getElementById(seccionId);

    window.scrollTo({
        top: seccion.offsetTop - 70,
        behavior: "smooth"
    });
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("oculto");
    observer.observe(sec);
});

function animarAlCarrito(imagen, destino) {

    const imgRect = imagen.getBoundingClientRect();
    const destRect = destino.getBoundingClientRect();

    const clon = imagen.cloneNode(true);
    clon.style.position = "fixed";
    clon.style.top = imgRect.top + "px";
    clon.style.left = imgRect.left + "px";
    clon.style.width = imgRect.width + "px";
    clon.style.height = imgRect.height + "px";
    clon.style.transition = "all 0.8s ease";
    clon.style.zIndex = "1000";
    clon.style.borderRadius = "12px";

    document.body.appendChild(clon);

    setTimeout(() => {
        clon.style.top = destRect.top + "px";
        clon.style.left = destRect.left + "px";
        clon.style.width = "20px";
        clon.style.height = "20px";
        clon.style.opacity = "0.5";
    }, 10);

    setTimeout(() => {
        clon.remove();
    }, 800);
}
