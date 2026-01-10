const express = require('express');
const router = express.Router();
const {
    obtenerTodasReservas,
    crearReserva,
    obtenerReservaPorId,
    actualizarReserva,
    eliminarReserva
  } = require('../controllers/reservasController');

// ⚠️ IMPORTANTE: Las rutas sin parámetros DEBEN ir ANTES de las rutas con parámetros

// GET /api/reservas - Obtener todas las reservas (con filtros opcionales)
router.get('/', obtenerTodasReservas);

// POST /api/reservas - Crear una nueva reserva
router.post('/', crearReserva);

// GET /api/reservas/:id - Obtener una reserva específica
router.get('/:id', obtenerReservaPorId);

// PUT /api/reservas/:id - Actualizar una reserva
router.put('/:id', actualizarReserva);

// DELETE /api/reservas/:id - Eliminar una reserva
router.delete('/:id', eliminarReserva);

module.exports = router;