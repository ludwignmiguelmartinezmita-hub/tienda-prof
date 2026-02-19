let carrito = [];

// Agregar producto
function agregarProducto(nombre, precio) {
    let productoExistente = carrito.find(item => item.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    actualizarCarrito();
}

// Actualizar carrito
function actualizarCarrito() {
    let contenedor = document.getElementById("lista-carrito");
    let cantidadSpan = document.getElementById("cantidad");
    let totalSpan = document.getElementById("total");

    contenedor.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((item, index) => {
        total += item.precio * item.cantidad;
        cantidadTotal += item.cantidad;

        contenedor.innerHTML += `
            <div class="item-carrito">
                <span>${item.nombre} x${item.cantidad}</span>
                <div>
                    <button onclick="cambiarCantidad(${index}, -1)">-</button>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                    <button onclick="eliminarProducto(${index})">❌</button>
                </div>
            </div>
        `;
    });

    cantidadSpan.innerText = cantidadTotal + " productos";
    totalSpan.innerText = "Bs " + total;
}

// Cambiar cantidad
function cambiarCantidad(index, cambio) {
    carrito[index].cantidad += cambio;

    if (carrito[index].cantidad <= 0) {
        carrito.splice(index, 1);
    }

    actualizarCarrito();
}

// Eliminar producto
function eliminarProducto(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// Mostrar formulario
function mostrarFormulario() {
    if (carrito.length === 0) {
        alert("Agrega productos primero");
        return;
    }
    document.getElementById("formulario").style.display = "block";
}

// Enviar pedido
function enviarPedido() {

    let nombre = document.getElementById("nombre").value;
    let telefono = document.getElementById("telefono").value;
    let entrega = document.getElementById("entrega").value;
    let direccion = document.getElementById("direccion").value;
    let pago = document.getElementById("pago").value;
    let observaciones = document.getElementById("observaciones").value;

    let total = 0;
    let mensaje = "Hola, quiero hacer este pedido:%0A%0A";

    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        mensaje += `- ${item.nombre} x${item.cantidad} = $${item.precio * item.cantidad}%0A`;
    });

    mensaje += `%0ATotal: $${total}%0A`;
    mensaje += `%0ANombre: ${nombre}`;
    mensaje += `%0ATeléfono: ${telefono}`;
    mensaje += `%0ATipo de entrega: ${entrega}`;
    mensaje += `%0ADirección: ${direccion}`;
    mensaje += `%0APago: ${pago}`;
    mensaje += `%0AObservaciones: ${observaciones}`;

    let numero = "77789156";
    window.open("https://wa.me/" + numero + "?text=" + mensaje, "_blank");

    cerrarFormulario();
}

function cerrarFormulario() {
    document.getElementById("formulario").style.display = "none";
}

function mostrarFormulario() {
    if (carrito.length === 0) {
        alert("Agrega productos primero");
        return;
    }
    document.getElementById("formulario").style.display = "flex";

}
