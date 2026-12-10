/* ==========================================================================
   SCRIPT PRINCIPAL DEL PORTAFOLIO
   Lógica en JavaScript puro (sin librerías) comentada paso a paso.
   ========================================================================== */

// 1. LOADER: Oculta la pantalla de carga cuando la página termina de cargar
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    // Pequeña pausa de 400ms para que la transición se vea suave
    setTimeout(() => {
      loader.classList.add('oculto');
    }, 400);
  }
});

// Esperamos a que el HTML esté listo antes de manipular el DOM
document.addEventListener('DOMContentLoaded', () => {

  // 2. SELECTOR DE TEMA (Modo día / Modo noche)
  const btnTema = document.getElementById('btn-tema');
  const raiz = document.documentElement;

  // Revisamos si el usuario ya había guardado un tema antes
  const temaGuardado = localStorage.getItem('tema-portafolio');
  if (temaGuardado === 'oscuro') {
    raiz.setAttribute('data-tema', 'oscuro');
    btnTema.textContent = '☀️ Modo día';
  }

  btnTema.addEventListener('click', () => {
    const esOscuro = raiz.getAttribute('data-tema') === 'oscuro';
    if (esOscuro) {
      raiz.removeAttribute('data-tema');
      btnTema.textContent = '🌙 Modo noche';
      localStorage.setItem('tema-portafolio', 'claro');
    } else {
      raiz.setAttribute('data-tema', 'oscuro');
      btnTema.textContent = '☀️ Modo día';
      localStorage.setItem('tema-portafolio', 'oscuro');
    }
  });

  // 3. MENÚ MÓVIL (Botón hamburguesa en pantallas pequeñas)
  const btnMenu = document.getElementById('btn-menu');
  const listaEnlaces = document.getElementById('lista-enlaces');

  btnMenu.addEventListener('click', () => {
    const estaAbierto = listaEnlaces.classList.toggle('abierto');
    btnMenu.setAttribute('aria-expanded', estaAbierto);
  });

  // Cierra el menú automáticamente al hacer clic en cualquier enlace
  listaEnlaces.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      listaEnlaces.classList.remove('abierto');
      btnMenu.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. FILTRO DE HABILIDADES POR CATEGORÍA (Manipulación del DOM)
  const botonesFiltro = document.querySelectorAll('.btn-filtro');
  const tarjetasHabilidad = document.querySelectorAll('.tarjeta-habilidad');

  botonesFiltro.forEach((boton) => {
    boton.addEventListener('click', () => {
      // Quitamos la clase 'activo' de todos los botones y se la ponemos al actual
      botonesFiltro.forEach((b) => b.classList.remove('activo'));
      boton.classList.add('activo');

      const categoriaElegida = boton.getAttribute('data-categoria');

      tarjetasHabilidad.forEach((tarjeta) => {
        const categoriaTarjeta = tarjeta.getAttribute('data-categoria');
        if (categoriaElegida === 'todas' || categoriaElegida === categoriaTarjeta) {
          tarjeta.classList.remove('oculta');
        } else {
          tarjeta.classList.add('oculta');
        }
      });
    });
  });

  // 5. CONTADOR DINÁMICO DE PROYECTOS
  const contadorProyectos = document.getElementById('contador-proyectos');
  const totalProyectos = document.querySelectorAll('.tarjeta-proyecto').length;
  if (contadorProyectos) {
    contadorProyectos.textContent = `Mostrando ${totalProyectos} proyectos`;
  }

  // 6. ANIMACIÓN DE APARICIÓN AL HACER SCROLL (IntersectionObserver)
  const seccionesAnimadas = document.querySelectorAll('.animar-scroll');
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target); // Solo anima una vez
        }
      });
    },
    { threshold: 0.12 }
  );

  seccionesAnimadas.forEach((seccion) => observador.observe(seccion));

  // 7. FORMULARIO DE CONTACTO (Respuesta visual sin recargar la página)
  const formulario = document.getElementById('formulario-contacto');
  const estadoFormulario = document.getElementById('estado-formulario');

  if (formulario) {
    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const nombre = document.getElementById('nombre').value.trim();
      estadoFormulario.textContent = `¡Gracias, ${nombre}! Tu mensaje fue recibido ✨`;
      formulario.reset();
    });
  }
});
