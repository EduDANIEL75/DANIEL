// HOME
const menuBtn = document.querySelector('.menu-btn');
const navigation = document.querySelector('.navigation');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  navigation.classList.toggle('active');
});
// slider-navigation
const btns = document.querySelectorAll('.nav-btn');
const slides = document.querySelectorAll('.video-slide');
const contents = document.querySelectorAll('.content');

var sliderNav = function(manual) {
  btns.forEach((btn) => {
    btn.classList.remove('active');
  });

  slides.forEach((slide) => {
    slide.classList.remove('active');
  });

  contents.forEach((content) => {
    content.classList.remove('active');
  });

  btns[manual].classList.add('active');
  slides[manual].classList.add('active');
  contents[manual].classList.add('active');
}

btns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    sliderNav(i);
  });
}); // <-- ¡ERROR CORREGIDO! El bucle se cierra aquí.


// ULTIMAS NOTICIAS
let noticiasCargadas = false;

document.getElementById("btn-noticias").addEventListener("click", () => {
  const seccionNoticias = document.getElementById("noticias");
  const btn = document.getElementById("btn-noticias");

  seccionNoticias.classList.toggle("oculto");

  if (seccionNoticias.classList.contains("oculto")) {
    btn.textContent = "Mostrar Noticias";
  } else {
    btn.textContent = "Ocultar Noticias";

    if (!noticiasCargadas) {
      fetch("noticias.json")
        .then(response => response.json())
        .then(data => {
          const contenedor = document.getElementById("contenedor-noticias");
          contenedor.innerHTML = "";

          data.forEach(noticia => {
            const div = document.createElement("div");
            div.classList.add("noticia");
            div.innerHTML = `
              <h3>${noticia.titulo}</h3>
              <p><em>${noticia.fecha}</em></p>
              <p>${noticia.contenido}</p>
            `;
            contenedor.appendChild(div);
          });

          noticiasCargadas = true;
        })
        .catch(error => {
          document.getElementById("contenedor-noticias").innerHTML =
            "<p>No se pudieron cargar las noticias.</p>";
          console.error("Error cargando noticias:", error);
        });
    }
  }
});

/* ============================================= */
/* CÓDIGO PARA MOSTRAR/OCULTAR TEXTO SECCIONES   */
/* ============================================= */

// Espera a que todo el HTML esté cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function() {

  // 1. Selecciona TODOS los títulos h2 dentro de .nueva-seccion
  const titulosSeccion = document.querySelectorAll('.nueva-seccion h2');

  // 2. Recorre cada uno de esos títulos
  titulosSeccion.forEach(titulo => {
    
    // 3. A cada título, le añade un "oyente" de evento 'click'
    titulo.addEventListener('click', () => {

      // 4. Cuando se hace clic, busca el elemento HERMANO (el párrafo <p>)
      const parrafo = titulo.nextElementSibling;

      // 5. Comprueba si el párrafo existe y es un <p>
      if (parrafo && parrafo.tagName === 'P') {
        
        // 6. Alterna (toggle) la clase 'mostrar' en el párrafo
        // Si la tiene, la quita. Si no la tiene, la añade.
        parrafo.classList.toggle('mostrar');

        // 7. (Opcional) Alterna la clase 'activo' en el título (para la flecha)
        titulo.classList.toggle('activo');
      }
      
    });
  });

});












