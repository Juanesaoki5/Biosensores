// EXPORTAR: convierte los datos en un CSV y lo descarga.
const Exportar = {
  descargarCSV(datos) {
    const csv = "t_s;A;N415\n" + datos.map(d => `${d.t};${d.A};${d.N}`).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    a.download = "medicion_" + new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-") + ".csv";
    a.click();
  }
};
