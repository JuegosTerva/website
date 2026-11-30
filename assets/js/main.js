
/* ------------ SCRIPT JUEGOS TERVA ---------------- */

// 1. Menú de navegación

// Seleccionamos los elementos del menú
const menuButton = document.querySelector('.site-header_toggle');
const navigation = document.querySelector('.site-nav');

// Comprobamos que ambos elementos existan
if (menuButton && navigation) {

  //SINCRONIZAR MENU AL CAMBIAR PANTALLA
  const mediaQuery = window.matchMedia('(min-width: 901px)');

  mediaQuery.addEventListener('change', (event) =>{
    if(event.matches){
      closeMenu();
    }
  });

  // FUNCIÓN PARA CAMBIAR EL ESTADO DEL MENÚ
  function setMenuState(isOpen){
    navigation.classList.toggle('is-open', isOpen);
    menuButton.classList.toggle('is-open', isOpen);

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  }

  // FUNCION CERRAR MENÚ
  function closeMenu(){
    //Cerrar navegacion
    setMenuState(false);
  }



  // Escuchamos el evento de clic
  menuButton.addEventListener('click', () => {

    // preguntamos si existe la clase is-open
    const isOpen = navigation.classList.contains('is-open');
    setMenuState(!isOpen);

  });

  const navLinks = navigation.querySelectorAll('a');

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) =>{

    // console.log(event.key);

    if(event.key === "Escape" && navigation.classList.contains("is-open")){
      closeMenu();
      menuButton.focus();
    };

  });

}