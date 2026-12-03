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
    $("c").textContent = "–"; $("c").classList.remove("fuera");
    $("c2").textContent = "Midiendo…";
    $("cb").style.display = "none"; $("cm").style.display = "none";
  }

  // Concentración estimada con la curva de calibración (la calcula el ESP32)
  function mostrarConcentracion(j) {
    const big = $("c"), sub = $("c2"), band = $("cb"), mark = $("cm");
    const R = CONFIG.RANGO, pct = c => Math.max(0, Math.min(1, c / R.max)) * 100;
    $("rmax").textContent = R.max.toFixed(1) + " mM";
    big.classList.remove("fuera"); band.style.display = "none"; mark.style.display = "block";
    const C = j.C_mM, err = j.err_mM;
    if (j.rango === "ok" && C != null) {
      big.textContent = C.toFixed(3) + " mM";
      sub.textContent = "≈ " + (C * 1000).toFixed(0) + " µM · error típico ± " + err.toFixed(3) + " mM";
      mark.style.left = pct(C) + "%";
      band.style.display = "block";
      band.style.left = pct(C - err) + "%";
      band.style.width = (pct(C + err) - pct(C - err)) + "%";
    } else if (j.rango === "bajo") {
      big.textContent = "< " + R.min.toFixed(3) + " mM"; big.classList.add("fuera");
      sub.textContent = "Por debajo del rango calibrado (" + R.min.toFixed(3) + "–" + R.max.toFixed(3) + " mM): no cuantificable";
      mark.style.left = "0%";
    } else if (j.rango === "alto") {
      big.textContent = "> " + R.max.toFixed(3) + " mM"; big.classList.add("fuera");
      sub.textContent = "Por encima del rango calibrado: diluya la muestra y repita";
      mark.style.left = "100%";
    } else {
      big.textContent = "–"; big.classList.add("fuera");
      sub.textContent = j.rango === "pocos_datos" ? "Medición inválida: faltaron puntos válidos" : "Medición inválida";
      mark.style.display = "none";
    }
  }

  function mostrarResultado(j) {
    if (j.pendiente_min == null) {
      $("v").textContent = "–";
      $("v2").textContent = j.n + " puntos válidos (insuficientes)";
    } else {
      $("v").textContent = j.pendiente_min.toFixed(5) + " A/min";
      $("v2").textContent = j.pendiente_s.toFixed(7) + " A/s · " + j.n + " puntos · A final " + j.A_final.toFixed(5) +
        (j.r2 != null ? " · R² " + j.r2.toFixed(3) : "");
    }
    if (j.rango !== undefined) mostrarConcentracion(j);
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
