
/* ------------ SCRIPT JUEGOS TERVA ---------------- */

// 1. Menú de navegación

// Seleccionamos los elementos del menú
const menuButton = document.querySelector('.site-header_toggle');
const navigation = document.querySelector('.site-nav');

// Comprobamos que ambos elementos existan
if (menuButton && navigation) {

  // FUNCION CERRAR MENÚ

  function closeMenu(){
    //Cerrar navegacion
    navigation.classList.remove('is-open');
    menuButton.classList.remove('is-open');
    //Actualizar boton
    menuButton.setAttribute('aria-expanded', 'false');

    //Actualizar ARIA
    menuButton.setAttribute('aria-label', 'Abrir menú');
  }

  // Escuchamos el evento de clic
  menuButton.addEventListener('click', () => {

    // Alternamos el estado del menú
    //const isOpen = navigation.classList.toggle('is-open');

    if(navigation.classList.contains('is-open')){
      closeMenu();
    }else{

      // Actualizamos el estado visual del botón
      menuButton.classList.add('is-open');
      navigation.classList.add('is-open');

      // Actualizamos los atributos de accesibilidad
      menuButton.setAttribute('aria-expanded', 'true');

      menuButton.setAttribute('aria-label', 'Cerrar menú');
    }

  });

  const navLinks = navigation.querySelectorAll('a');

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

}


