// MAIN: el director. Guarda el estado y conecta Comunicacion con Interfaz.
(function () {
  const app = { conectado: false, estado: "", datos: [] };

  function refrescar() {
    Interfaz.actualizarBotones({
      conectado: app.conectado, estado: app.estado, hayDatos: app.datos.length > 0
    });
  }

  Interfaz.mostrarBase(CONFIG.BASE);

  // Botones -> comandos
  Interfaz.alPulsar({
    oscuro:  () => Comunicacion.enviar("dark"),
    blanco:  () => Comunicacion.enviar("blank"),
    iniciar: () => Comunicacion.enviar("start"),
    reset:   () => Comunicacion.enviar("reset"),
    csv:     () => Exportar.descargarCSV(app.datos)
  });

  // Mensajes del ESP32 -> pantalla
  Comunicacion.iniciar({
    alConexion(txt) {
      app.conectado = (txt === "conectado");
      Interfaz.setConexion(txt);
      if (app.conectado) Interfaz.log("Conectado al broker");
      refrescar();
    },
    alEstado(e) { app.estado = e; Interfaz.setEstado(e); refrescar(); },
    alInicio()  { app.datos = []; Interfaz.limpiar(); Interfaz.dibujarGrafica(app.datos); refrescar(); },
    alDato(p)   { app.datos.push(p); Interfaz.agregarFila(p); Interfaz.dibujarGrafica(app.datos); refrescar(); },
    alResultado(j) { Interfaz.mostrarResultado(j); },
    alMensaje(s)   { Interfaz.log(s); }
  });

  window.addEventListener("resize", () => Interfaz.dibujarGrafica(app.datos));
  Interfaz.dibujarGrafica(app.datos);
  refrescar();
})();
