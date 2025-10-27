document.addEventListener("DOMContentLoaded", () => {
  const botonesAgregar = document.querySelectorAll(".agregar");
  const carritoBody = document.getElementById("carrito-body");
  const totalElemento = document.getElementById("total");
  const form = document.getElementById("form-compra");
  const metodoPago = document.getElementById("metodo-pago");
  const opcionesPago = document.getElementById("opciones-pago");
  const mensajeFinal = document.getElementById("mensaje-final");

  let carrito = [];


  function actualizarCarrito() {
    carritoBody.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
      const subtotal = item.precio * item.cantidad;
      total += subtotal;

      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${item.nombre}</td>
        <td>${item.cantidad}</td>
        <td>Bs${item.precio}</td>
        <td>Bs${subtotal.toFixed(2)}</td>
        <td><button class="eliminar" data-index="${index}">❌</button></td>
      `;
      carritoBody.appendChild(fila);
    });

    totalElemento.textContent = `Total: Bs${total.toFixed(2)}`;
    agregarEventosEliminar();
  }


  botonesAgregar.forEach((boton) => {
    boton.addEventListener("click", () => {
      const card = boton.closest(".producto-card");
      const nombre = card.querySelector("h3").textContent;
      const precio = parseFloat(card.querySelector(".precio").textContent.replace("Bs", ""));
      const cantidad = parseInt(card.querySelector(".cantidad").value);

      if (cantidad > 0) {
        const existente = carrito.find(item => item.nombre === nombre);
        if (existente) {
          existente.cantidad += cantidad;
        } else {
          carrito.push({ nombre, precio, cantidad });
        }
        actualizarCarrito();
      }
    });
  });


  function agregarEventosEliminar() {
    document.querySelectorAll(".eliminar").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        carrito.splice(index, 1);
        actualizarCarrito();
      });
    });
  }

  
  metodoPago.addEventListener("change", () => {
    opcionesPago.innerHTML = "";
    const metodo = metodoPago.value;
    const total = parseFloat(totalElemento.textContent.replace("Total: Bs", "")) || 0;

    if (metodo === "qr") {
      opcionesPago.innerHTML = `
        <h4>Escanea este código QR para pagar Bs${total.toFixed(2)}</h4>
        <img src="../imagenes/qr.jpeg" alt="Código QR" class="qr-img">
      `;
    } else if (metodo === "tarjeta") {
      opcionesPago.innerHTML = `
        <label>Número de tarjeta:</label>
        <input type="text" id="num-tarjeta" maxlength="16" placeholder="0000 0000 0000 0000" required>
        <label>Fecha de vencimiento:</label>
        <input type="month" id="vencimiento" required>
        <label>CVV:</label>
        <input type="text" id="cvv" maxlength="3" required>
        <p>Total a pagar: <strong>Bs${total.toFixed(2)}</strong></p>
      `;
    }
  });


  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    const nombre = document.getElementById("nombre").value.trim();
    const carnet = document.getElementById("carnet").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const metodo = metodoPago.value;

    if (!nombre || !carnet || !direccion || !telefono || !metodo) {
      alert("Por favor completa todos los campos.");
      return;
    }

    mensajeFinal.style.display = "block";
    mensajeFinal.textContent = `✅ ¡Gracias por tu compra, ${nombre}! 
Tu pedido ha sido confirmado.`;

    carrito = [];
    actualizarCarrito();
    form.reset();
    opcionesPago.innerHTML = "";
  });
});
