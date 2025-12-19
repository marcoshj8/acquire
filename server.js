require("dotenv").config();
const express = require("express");
const acquireRoutes = require("./routes/acquireRoutes")

const PORT = process.env.PORT || 3001;


// --------- Añadido por mí ---------
const mongoose = require('mongoose');
// Conectar a MongoDB
mongoose.connect('mongodb://localhost:27017/predictor')
.then(() => {
console.log('Conexión a la base de datos establecida');
}).catch(err => {
console.error('Error de conexión a la base de datos:', err);
});
// ----------------------------------


const app = express();
app.use(express.json());

// Rutas del servicio PREDICT
app.use("/", acquireRoutes);

// Arranque del servidor + carga del modelo
app.listen(PORT, async () => {
  const serverUrl = `http://localhost:${PORT}`;
  console.log(`[ACQUIRE] Servicio escuchando en ${serverUrl}`);
});
