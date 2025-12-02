function hideLoader() {
  const loader = document.getElementById('loader');
  const app = document.getElementById('app');

  if (!loader) {
    console.warn("No se encontró el elemento #loader");
    return;
  }

  // Añadimos clase para animar la salida
  loader.classList.add('loaded');

  // Mostrar el contenido principal después de la transición
  setTimeout(() => {
    if (app) app.classList.add('visible');
    // opcional: remover del DOM para liberar recursos
    loader.remove();
    console.log("Loader ocultado correctamente");
  }, 550); // debe ser >= al transition en CSS (0.5s)
}



// Opción 2 (fallback): si por alguna razón el load tarda mucho, ocultar en 6s
setTimeout(() => {
  if (document.getElementById('loader')) {
    hideLoader();
  }
}, 600);

    
