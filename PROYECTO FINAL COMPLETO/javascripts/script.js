function abrirModal(id) {
  document.getElementById(id).style.display = "flex";
}
function cerrarModal(id) {
  document.getElementById(id).style.display = "none";
}


document.querySelectorAll('.estrellas').forEach(estrellas => {
  const estrellasInd = estrellas.querySelectorAll('.estrella');
  estrellasInd.forEach(estrella => {
    estrella.addEventListener('click', () => {
      const valor = estrella.getAttribute('data-value');
      estrellas.setAttribute('data-rating', valor);

      estrellasInd.forEach(e => {
        e.classList.toggle('activa', e.getAttribute('data-value') <= valor);
      });

      mostrarMensaje(`¡Gracias por calificar con ${valor} ${valor == 1 ? 'estrella' : 'estrellas'}!`);
    });
  });
});

function mostrarMensaje(texto) {
  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje-flotante';
  mensaje.textContent = texto;
  document.body.appendChild(mensaje);

  setTimeout(() => {
    mensaje.classList.add('ocultar');
    setTimeout(() => mensaje.remove(), 500);
  }, 2000);
}