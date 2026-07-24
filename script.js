let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio, cantidad) {

    cantidad = parseInt(cantidad);

    if (cantidad <= 0) {
        alert("La cantidad debe ser mayor que 0");
        return;
    }

    carrito.push({
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    });

    mostrarCarrito();

}

function mostrarCarrito() {

    let lista = document.getElementById("carrito");

    lista.innerHTML = "";

    total = 0;

    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        total += subtotal;

        lista.innerHTML += `
            <p>
                ${producto.nombre}
                x ${producto.cantidad}
                = $${subtotal.toFixed(2)}
            </p>
        `;

    });

    document.getElementById("total").innerHTML =
        "Total: $" + total.toFixed(2);

}

function enviarPedido() {

    if (carrito.length == 0) {

        alert("Debes agregar productos al carrito.");

        return;

    }

    let nombre =
        document.getElementById("nombre").value;

    let telefono =
        document.getElementById("telefono").value;

    let direccion =
        document.getElementById("direccion").value;

    let observacion =
        document.getElementById("observacion").value;

    if (
        nombre == "" ||
        telefono == "" ||
        direccion == ""
    ) {

        alert("Completa todos los datos.");

        return;

    }

    let mensaje = "🛒 *NUEVO PEDIDO CHOCOMEALS*%0A%0A";

    mensaje += "👤 Nombre: " + nombre + "%0A";

    mensaje += "📞 Teléfono: " + telefono + "%0A";

    mensaje += "📍 Dirección: " + direccion + "%0A%0A";

    mensaje += "*PRODUCTOS*%0A";

    carrito.forEach(producto => {

        mensaje +=
            "• " +
            producto.nombre +
            " x" +
            producto.cantidad +
            " - $" +
            (producto.precio * producto.cantidad).toFixed(2) +
            "%0A";

    });

    mensaje += "%0A💰 Total: $" + total.toFixed(2);

    mensaje += "%0A%0A📝 Observaciones: " + observacion;

    window.open(
        "https://wa.me/50379130617?text=" + mensaje,
        "_blank"
    );

}