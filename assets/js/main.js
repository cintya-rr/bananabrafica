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
const botones = document.querySelectorAll('.btn');
const items = document.querySelectorAll('.item');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    // 1. Quitar la clase 'activo' del botón anterior y ponerla en el actual
    document.querySelector('.btn.activo').classList.remove('activo');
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
