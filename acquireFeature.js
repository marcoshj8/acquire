// acquire/acquireFeature.js
const fetchKunna = require("../services/fetchKunna");
const Feature = require("../models/Feature");

/**
 * Hace la solicitud a Kunna, forma un feature y lo guarda en MongoDB.
 * @param {Date} timeStart - Inicio del rango de tiempo
 * @param {Date} timeEnd - Fin del rango de tiempo
 */
async function acquireFeature(timeStart, timeEnd) {
  try {
    // 1. Obtener datos de Kunna
    const result = await fetchKunna(timeStart, timeEnd);

    // 2. Formar un feature
    // Por simplicidad: tomamos el primer valor de la primera columna numérica
    const value = result.values.length ? result.values[0][1] : 0;

    const feature = new Feature({
      timestamp: new Date(),
      value
    });

    // 3. Guardar en MongoDB
    await feature.save();
    console.log("Feature guardado:", feature);
  } catch (error) {
    console.error("Error en acquireFeature:", error.message);
  }
}

module.exports = acquireFeature;
