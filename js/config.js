// CONFIG: lo único que normalmente tendrás que editar.
const CONFIG = {
  BASE: "lacasa/esp32_bio",                 // debe ser igual al BASE del ESP32
  WS_URL: "wss://broker.emqx.io:8084/mqtt", // broker público de EMQX por WebSocket
  RANGO: { min: 0.025, max: 1.0 }           // mM: rango calibrado (debe coincidir con C_MIN/C_MAX del ESP32)
};
