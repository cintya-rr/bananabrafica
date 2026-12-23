/* MENÚ: marca con .active el link de la sección que se está viendo */
document.addEventListener('DOMContentLoaded', () => {
  const links = [...document.querySelectorAll('#menu .nav-link[href^="#"]')];

  // Solo las secciones que ya existen en la página (las que falten se ignoran)
  const secciones = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!secciones.length) return;

  function marcarActivo() {
    // Línea de referencia: 40% de la altura de la ventana
    const linea = window.innerHeight * 0.4;
    let actual = secciones[0];

    // La sección activa es la última cuyo borde superior ya pasó esa línea
    secciones.forEach(seccion => {
      if (seccion.getBoundingClientRect().top <= linea) actual = seccion;
    });

    // Si ya se llegó al final de la página, la activa es la última sección
    const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (alFinal && window.scrollY > 0) actual = secciones[secciones.length - 1];

    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + actual.id);
    });
  }

  window.addEventListener('scroll', marcarActivo, { passive: true });
  window.addEventListener('resize', marcarActivo);
  marcarActivo();
});

/* AÑO ACTUAL */
const anio = document.getElementById("anio");
if (anio) {
  anio.textContent = String(new Date().getFullYear());
}

/* Filtro galeria */
const botones = document.querySelectorAll('.btn[data-filter]'); // solo los botones del filtro (antes también tomaba el botón Enviar)
const items = document.querySelectorAll('.item');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    // 1. Quitar la clase 'activo' del botón anterior y ponerla en el actual
    document.querySelector('.btn[data-filter].activo').classList.remove('activo');
    boton.classList.add('activo');

    // 2. Obtener la categoría seleccionada
    const filtro = boton.getAttribute('data-filter');

    // 3. Mostrar u ocultar imágenes
    items.forEach(item => {
      const categoria = item.getAttribute('data-category');

      if (filtro === 'todos' || filtro === categoria) {
        item.classList.remove('oculto');
      } else {
        item.classList.add('oculto');
      }
    });
  });
});
/* FORMULARIO DE CONTACTO */
// Los mensajes se envían por FormSubmit (https://formsubmit.co) a este correo.
// Para recibirlos en otro correo, solo cambia la dirección.
const CORREO_DESTINO = 'banana.brafica@gmail.com';

const formulario = document.getElementById('formulario');
const aviso = document.getElementById('aviso');
const avisoError = document.getElementById('avisoError');

if (formulario && aviso) {
  const boton = formulario.querySelector('button[type="submit"]');
  const textoBoton = boton.textContent;

  const ocultarAvisos = () => {
    aviso.classList.add('d-none');
    if (avisoError) avisoError.classList.add('d-none');
  };

  formulario.addEventListener('submit', async evento => {
    evento.preventDefault(); // evita que la página se recargue
    ocultarAvisos();

    // Quita espacios sobrantes para que "   " no cuente como texto
    formulario.querySelectorAll('input, textarea').forEach(campo => {
      campo.value = campo.value.trim();
    });

    // Si falta algo, Bootstrap marca los campos en rojo y no se envía
    if (!formulario.checkValidity()) {
      formulario.classList.add('was-validated');
      const primero = formulario.querySelector(':invalid');
      if (primero) primero.focus();
      return;
    }

    const datos = {
      nombre: formulario.nombre.value,
      correo: formulario.correo.value,
      mensaje: formulario.mensaje.value,
      _honey: formulario._honey ? formulario._honey.value : '', // trampa anti-spam
      _replyto: formulario.correo.value, // "Responder" le contesta a quien escribió
      _subject: 'Nuevo mensaje de ' + formulario.nombre.value + ' (sitio Banana Bráfica)',
      _template: 'table',
      _captcha: 'false'
    };

    // Mientras se envía, el botón se bloquea para no mandar el mensaje dos veces
    boton.disabled = true;
    boton.textContent = 'Enviando…';

    try {
      const respuesta = await fetch('https://formsubmit.co/ajax/' + CORREO_DESTINO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(datos)
      });
      const resultado = await respuesta.json();

      if (!respuesta.ok || String(resultado.success) !== 'true') {
        throw new Error(resultado.message || 'El servicio rechazó el envío');
      }

      // Enviado: se muestra el aviso y se limpia el formulario
      formulario.reset();
      formulario.classList.remove('was-validated');
      aviso.classList.remove('d-none');
    } catch (error) {
      // Sin internet o el servicio falló: se conserva lo escrito para reintentar
      console.error('Formulario de contacto:', error);
      if (avisoError) avisoError.classList.remove('d-none');
    } finally {
      boton.disabled = false;
      boton.textContent = textoBoton;
    }
  });

  // Al volver a escribir se ocultan los avisos anteriores
  formulario.addEventListener('input', ocultarAvisos);
}

/* AOS */
if (typeof AOS !== 'undefined') AOS.init({
  duration: 700,
  once: true
});