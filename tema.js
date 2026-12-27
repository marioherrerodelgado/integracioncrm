/* Portada: Aurora de día (8:00–20:00) y Noche el resto, con la hora de quien visita.
   Va en el <head>, antes de los estilos, para que no se vea el cambio de color. */
(function () {
  var hora = new Date().getHours();
  if (hora < 8 || hora >= 20) document.documentElement.setAttribute("data-tema", "noche");
})();
