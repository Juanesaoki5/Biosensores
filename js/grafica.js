// GRAFICA: solo sabe dibujar. Recibe un canvas y una lista de puntos {t, A}.
const Grafica = {
  dibujar(cv, datos) {
    const r = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    cv.width = w * r; cv.height = h * r;
    const g = cv.getContext("2d");
    g.scale(r, r); g.clearRect(0, 0, w, h);

    const mu = "#a69a88", ln = "rgba(217,178,95,.18)", kin = "#d9b25f", shu = "#d3382c";
    const L = 50, B = 24, T = 8, R = 10;               // márgenes
    const tmax = Math.max(60, ...datos.map(d => d.t));
    let amin = Math.min(0, ...datos.map(d => d.A));
    let amax = Math.max(0.01, ...datos.map(d => d.A));
    const pad = (amax - amin) * 0.1; amin -= pad; amax += pad;

    const X = t => L + (t / tmax) * (w - L - R);       // tiempo -> píxel x
    const Y = a => T + (1 - (a - amin) / (amax - amin)) * (h - T - B); // A -> píxel y

    g.font = "11px 'Zen Kaku Gothic New', system-ui";
    g.fillStyle = mu; g.strokeStyle = ln; g.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {                     // rejilla y etiquetas
      const a = amin + (amax - amin) * i / 4, y = Y(a);
      g.beginPath(); g.moveTo(L, y); g.lineTo(w - R, y); g.stroke();
      g.textAlign = "right"; g.fillText(a.toFixed(3), L - 4, y + 4);
      const t = tmax * i / 4;
      g.textAlign = "center"; g.fillText(Math.round(t) + " s", X(t), h - 6);
    }
    if (!datos.length) return;

    g.strokeStyle = kin; g.lineWidth = 2; g.beginPath();            // línea
    datos.forEach((d, i) => i ? g.lineTo(X(d.t), Y(d.A)) : g.moveTo(X(d.t), Y(d.A)));
    g.stroke();
    g.fillStyle = shu;                                              // puntos
    datos.forEach(d => { g.beginPath(); g.arc(X(d.t), Y(d.A), 3, 0, 7); g.fill(); });
  }
};
