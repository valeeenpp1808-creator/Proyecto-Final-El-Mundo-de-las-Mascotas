// EL MUNDO DE LAS MASCOTAS - LABORATORIO 8
// Bootstrap, tarjetas dinámicas, ventana modal, validación y Chart.js

console.log('=== El Mundo de las Mascotas | Laboratorio 8 ===');

// 1. MENÚ HAMBURGUESA
const botonMenu = document.querySelector('.menu-toggle');
const navLista = document.querySelector('.nav-lista');

if (botonMenu && navLista) {
  botonMenu.addEventListener('click', () => {
    navLista.classList.toggle('activo');
    botonMenu.setAttribute('aria-expanded', navLista.classList.contains('activo'));
  });
}

// 2. FORMULARIO DE CONTACTO: validación Bootstrap y envío al servidor
const formulario = document.querySelector('#form-contacto');

if (formulario) {
  const botonEnviar = document.querySelector('#boton-enviar');
  const mensajeFormulario = document.querySelector('#form-mensaje');
  const sonidoExito = new Audio('audio/sonido-mascotas.wav');

  function marcarCampo(selector, valido) {
    const campo = document.querySelector(selector);
    if (!campo) return;

    campo.classList.toggle('is-valid', valido);
    campo.classList.toggle('is-invalid', !valido);
  }

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nombre = document.querySelector('#nombre').value.trim();
    const correo = document.querySelector('#correo').value.trim();
    const mascota = document.querySelector('#mascota').value;
    const mensaje = document.querySelector('#mensaje').value.trim();

    const nombreOk = nombre !== '';
    const correoOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    const mascotaOk = mascota !== '';
    const mensajeOk = mensaje !== '';

    marcarCampo('#nombre', nombreOk);
    marcarCampo('#correo', correoOk);
    marcarCampo('#mascota', mascotaOk);
    marcarCampo('#mensaje', mensajeOk);

    if (!nombreOk || !correoOk || !mascotaOk || !mensajeOk) {
      mensajeFormulario.textContent = 'Revisa los campos marcados e inténtalo nuevamente.';
      mensajeFormulario.className = 'mensaje-error';
      return;
    }

    botonEnviar.disabled = true;
    botonEnviar.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Enviando...';
    mensajeFormulario.textContent = '';
    mensajeFormulario.className = '';

    try {
      const respuesta = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, mascota, mensaje })
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        mensajeFormulario.textContent = resultado.error || 'No se pudo enviar el mensaje.';
        mensajeFormulario.className = 'mensaje-error';
        return;
      }

      mensajeFormulario.textContent = resultado.texto;
      mensajeFormulario.className = 'mensaje-exito';
      formulario.reset();

      ['#nombre', '#correo', '#mascota', '#mensaje'].forEach((selector) => {
        const campo = document.querySelector(selector);
        campo.classList.remove('is-valid', 'is-invalid');
      });

      sonidoExito.currentTime = 0;
      sonidoExito.play().catch(() => {});
    } catch (error) {
      mensajeFormulario.textContent = 'No se pudo conectar con el servidor. Intenta nuevamente.';
      mensajeFormulario.className = 'mensaje-error';
      console.error('Error al enviar el formulario:', error);
    } finally {
      botonEnviar.disabled = false;
      botonEnviar.innerHTML = '<i class="bi bi-send me-2"></i>Enviar mensaje';
    }
  });
}

// 3. PRODUCTOS: crear tarjetas Bootstrap con los datos de la API
const contenedorProductos = document.querySelector('#lista-productos');

if (contenedorProductos) {
  const cargarProductos = async () => {
    try {
      const respuesta = await fetch('/api/menu');
      if (!respuesta.ok) throw new Error('Respuesta ' + respuesta.status);

      const productos = await respuesta.json();
      contenedorProductos.innerHTML = '';

      productos.forEach((producto) => {
        const columna = document.createElement('article');
        columna.className = 'col-12 col-md-6 col-lg-4';

        columna.innerHTML = `
          <div class="card producto h-100">
            <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
            <div class="card-body d-flex flex-column">
              <span class="badge text-bg-info align-self-start mb-2">${producto.categoria}</span>
              <h3 class="card-title h5">${producto.nombre}</h3>
              <p class="card-text">${producto.descripcion}</p>
              <p class="mt-auto mb-3"><strong>Precio:</strong> B/. ${Number(producto.precio).toFixed(2)}</p>
              <button
                class="btn btn-outline-primary btn-sm"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#modalProducto"
                data-nombre="${producto.nombre}"
                data-descripcion="${producto.descripcion} Precio: B/. ${Number(producto.precio).toFixed(2)}">
                <i class="bi bi-eye me-2"></i>Ver detalle
              </button>
            </div>
          </div>
        `;

        contenedorProductos.appendChild(columna);
      });
    } catch (error) {
      contenedorProductos.innerHTML = '<p class="text-danger">No fue posible cargar los productos. Verifica que el servidor esté encendido.</p>';
      console.error('Error al cargar los productos:', error);
    }
  };

  cargarProductos();
}

// 4. VENTANA MODAL: mostrar los datos del producto seleccionado
const modalProducto = document.querySelector('#modalProducto');

if (modalProducto) {
  modalProducto.addEventListener('show.bs.modal', (evento) => {
    const boton = evento.relatedTarget;
    document.querySelector('#modal-titulo').textContent = boton.dataset.nombre;
    document.querySelector('#modal-texto').textContent = boton.dataset.descripcion;
  });
}

// 5. VIDEO: botón para reproducir o pausar
const video = document.querySelector('#video-mascotas');
const botonVideo = document.querySelector('#boton-video');

if (video && botonVideo) {
  botonVideo.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      botonVideo.textContent = 'Pausar video';
    } else {
      video.pause();
      botonVideo.textContent = 'Reproducir video';
    }
  });

  video.addEventListener('ended', () => {
    botonVideo.textContent = 'Reproducir video';
  });
}

// 6. MÚSICA DE FONDO
const musica = document.querySelector('#musica-fondo');
const botonMusica = document.querySelector('#boton-musica');

if (musica && botonMusica) {
  botonMusica.addEventListener('click', () => {
    if (musica.paused) {
      musica.play().then(() => {
        botonMusica.textContent = 'Pausar música';
      }).catch(() => {
        botonMusica.textContent = 'Toca para reproducir música';
      });
    } else {
      musica.pause();
      botonMusica.textContent = 'Reproducir música';
    }
  });
}

// 7. SELLO DIBUJADO CON CANVAS
const canvas = document.querySelector('#sello-mascotas');

if (canvas) {
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e0f4fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(160, 72, 48, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb703';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#023047';
    ctx.stroke();
    ctx.fillStyle = '#023047';
    ctx.textAlign = 'center';
    ctx.font = 'bold 36px Arial';
    ctx.fillText('🐾', 160, 84);
    ctx.font = 'bold 17px Arial';
    ctx.fillText('CUIDAR ES AMAR', 160, 145);
  }
}

// 8. GRÁFICO DE PRECIOS CON CHART.JS
const lienzoPrecios = document.querySelector('#grafico-precios');

if (lienzoPrecios) {
  const dibujarGrafico = async () => {
    try {
      const respuesta = await fetch('/api/menu');
      if (!respuesta.ok) throw new Error('Respuesta ' + respuesta.status);

      const productos = await respuesta.json();

      new Chart(lienzoPrecios, {
        type: 'bar',
        data: {
          labels: productos.map((producto) => producto.nombre),
          datasets: [{
            label: 'Precio (B/.)',
            data: productos.map((producto) => producto.precio),
            backgroundColor: '#8ecae6',
            borderColor: '#087e9b',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: 'Precio en balboas' }
            }
          },
          plugins: {
            legend: { display: true }
          }
        }
      });
    } catch (error) {
      console.error('No se pudo cargar el gráfico:', error);
    }
  };

  dibujarGrafico();
}
