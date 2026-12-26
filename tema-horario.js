/* Portada según la hora de España: Aurora de 8:00 a 20:00 y Noche el resto.
   Va en el <head> sin defer para decidir antes de pintar: así no hay destello.
   Sin JavaScript se ve Aurora, que es el aspecto por defecto en tema-horario.css. */
(() => {
  const DIA_DESDE = 8;
  const DIA_HASTA = 20;
  const raiz = document.documentElement;
  let forzado = null; // solo lo cambia el botón de prueba

  const momentoAhora = () => {
    try {
      // Hora peninsular aunque el visitante esté en otro país; incluye el cambio de verano.
      const hora = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", hourCycle: "h23" }).format(new Date()));
      return hora >= DIA_DESDE && hora < DIA_HASTA ? "dia" : "noche";
    } catch {
      return "dia";
    }
  };

  const aplicar = () => {
    const momento = forzado || momentoAhora();
    raiz.dataset.momento = momento;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", momento === "noche" ? "#07111f" : "#d5f5e6");
  };

  aplicar();
  // No cambia mientras se está leyendo: se revisa al volver a la pestaña o con «atrás».
  document.addEventListener("visibilitychange", () => { if (!document.hidden) aplicar(); });
  window.addEventListener("pageshow", aplicar);

  /* Botón de prueba: nunca en la web publicada, solo en local y en las vistas previas. */
  if (/(^|\.)integracioncrm\.com$/.test(location.hostname)) return;
  document.addEventListener("DOMContentLoaded", () => {
    const opciones = [[null, "Por hora"], ["dia", "Aurora"], ["noche", "Noche"]];
    const caja = document.createElement("div");
    caja.className = "prueba-momento";
    caja.setAttribute("role", "group");
    caja.setAttribute("aria-label", "Prueba del cambio día y noche");
    const botones = opciones.map(([valor, texto]) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = texto;
      boton.addEventListener("click", () => { forzado = valor; aplicar(); marcar(); });
      caja.append(boton);
      return [valor, boton];
    });
    const marcar = () => botones.forEach(([valor, boton]) => boton.setAttribute("aria-pressed", String(valor === forzado)));
    marcar();
    document.body.append(caja);
  });
})();
