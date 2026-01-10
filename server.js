require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Importar rutas
const reservasRoutes = require('./routes/reservas');

// Usar rutas
app.use('/api/reservas', reservasRoutes);

app.get('/', (req, res) => {
res.json({ mensaje: 'API de Reservas Hoteleras funcionando' });
});

app.listen(PORT, () => {
console.log(`Servidor corriendo en http://localhost:${PORT}`);
});