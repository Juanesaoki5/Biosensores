// COMUNICACION: habla con el broker MQTT. NO toca la pantalla.
// Cuando pasa algo, avisa llamando a las funciones ("callbacks") que le dé main.js.
const Comunicacion = (function () {
  let cliente;

  function iniciar(cb) {
    const BASE = CONFIG.BASE;
    cliente = mqtt.connect(CONFIG.WS_URL, {
      clientId: "web_" + Math.random().toString(16).slice(2, 8),
      reconnectPeriod: 3000
    });

    cliente.on("connect", () => { cliente.subscribe(BASE + "/#"); cb.alConexion("conectado"); });
    cliente.on("reconnect", () => cb.alConexion("reconectando"));
    cliente.on("close", () => cb.alConexion("desconectado"));
    cliente.on("error", e => cb.alMensaje("Error: " + e.message));

    cliente.on("message", (topic, buf) => {
      const tema = topic.slice(BASE.length + 1);   // "estado", "dato", ...
      const txt = buf.toString();
      try {
        if (tema === "estado") cb.alEstado(JSON.parse(txt).estado);
        else if (tema === "inicio") cb.alInicio();
        else if (tema === "dato") cb.alDato(JSON.parse(txt));
        else if (tema === "resultado") cb.alResultado(JSON.parse(txt));
        else if (tema === "msg") cb.alMensaje(txt);
      } catch (e) {
        cb.alMensaje("Mensaje no válido en " + tema + ": " + txt);
      }
    });
  }

  function enviar(comando) { cliente.publish(CONFIG.BASE + "/cmd", comando); }

  return { iniciar, enviar };
})();
