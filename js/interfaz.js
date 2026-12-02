// INTERFAZ: lo único que toca el HTML. NO sabe nada de MQTT.
const Interfaz = (function () {
  const $ = id => document.getElementById(id);

  function mostrarBase(b) { $("base").textContent = b; }
  function setConexion(t) { $("cn").textContent = t; }
  function setEstado(e) { $("st").textContent = e.replace("_", " "); }

  function actualizarBotones({ conectado, estado, hayDatos }) {
    $("sC").className = "seal" + (conectado ? " on" : "");
    $("sE").className = "seal" + (estado === "MIDIENDO" ? " run" : estado === "LISTO" ? " on" : "");
    $("bD").disabled = !conectado || estado === "MIDIENDO";
    $("bB").disabled = !conectado || estado !== "SIN_BLANCO";
    $("bS").disabled = !conectado || estado !== "LISTO";
    $("bR").disabled = !conectado;
    $("bC").disabled = !hayDatos;
  }

  function agregarFila(p) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${p.t.toFixed(1)}</td><td>${p.A.toFixed(5)}</td><td>${p.N}</td>`;
    $("tb").appendChild(tr);
    $("tb").parentElement.scrollTop = 1e6;
  }

  function limpiar() {
    $("tb").innerHTML = "";
    $("v").textContent = "–";
    $("v2").textContent = "Midiendo…";
  }

  function mostrarResultado(j) {
    $("v").textContent = j.pendiente_min.toFixed(5) + " A/min";
    $("v2").textContent = j.pendiente_s.toFixed(7) + " A/s · " + j.n + " puntos · A final " + j.A_final.toFixed(5);
  }

  function log(s) {
    const d = $("log");
    d.textContent += new Date().toLocaleTimeString() + "  " + s + "\n";
    d.scrollTop = d.scrollHeight;
  }

  function dibujarGrafica(datos) { Grafica.dibujar($("cv"), datos); }

  // Conecta cada botón con una función que le pasa main.js
  function alPulsar(f) {
    $("bD").onclick = f.oscuro;
    $("bB").onclick = f.blanco;
    $("bS").onclick = f.iniciar;
    $("bR").onclick = f.reset;
    $("bC").onclick = f.csv;
  }

  return { mostrarBase, setConexion, setEstado, actualizarBotones, agregarFila,
           limpiar, mostrarResultado, log, dibujarGrafica, alPulsar };
})();
