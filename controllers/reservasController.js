let reservas = [];
let idContador = 1;

// Reservas de ejemplo para pruebas
reservas = [
    {
        id: 1,
        hotel: "Hotel Paraíso",
        tipo_habitacion: "doble",
        num_huespedes: 3,
        fecha_inicio: "2023-05-15",
        fecha_fin: "2023-05-20",
        estado: "confirmada",
        cliente: {
            nombre: "Juan Pérez",
            email: "juan@email.com",
            telefono: "+56912345678"
        },
        precio: 450000,
        fecha_creacion: "2023-04-01"
    },
    {
        id: 2,
        hotel: "Hotel Paraíso",
        tipo_habitacion: "suite",
        num_huespedes: 2,
        fecha_inicio: "2023-06-01",
        fecha_fin: "2023-06-05",
        estado: "confirmada",
        cliente: {
            nombre: "María González",
            email: "maria@email.com",
            telefono: "+56987654321"
        },
        precio: 800000,
        fecha_creacion: "2023-05-10"
    },
    {
        id: 3,
        hotel: "Hotel Lux",
        tipo_habitacion: "suite familiar",
        num_huespedes: 5,
        fecha_inicio: "2023-07-10",
        fecha_fin: "2023-07-15",
        estado: "pendiente",
        cliente: {
            nombre: "Carlos Rodríguez",
            email: "carlos@email.com",
            telefono: "+56911223344"
        },
        precio: 1200000,
        fecha_creacion: "2023-06-01"
    },
    {
        id: 4,
        hotel: "Hotel Lux",
        tipo_habitacion: "doble",
        num_huespedes: 2,
        fecha_inicio: "2023-08-20",
        fecha_fin: "2023-08-25",
        estado: "cancelada",
        cliente: {
            nombre: "Ana Martínez",
            email: "ana@email.com",
            telefono: "+56955443322"
        },
        precio: 500000,
        fecha_creacion: "2023-07-15"
    }
];

idContador = 5; // El siguiente ID será 5 

// Obtener todas las reservas (con filtros opcionales)
const obtenerTodasReservas = (req, res) => {
  let reservasFiltradas = [...reservas]; // Copia del array

  // Filtrar por hotel
  if (req.query.hotel) {
    reservasFiltradas = reservasFiltradas.filter(r => 
      r.hotel.toLowerCase().includes(req.query.hotel.toLowerCase())
    );
  }

  // Filtrar por tipo de habitación
  if (req.query.tipo_habitacion) {
    reservasFiltradas = reservasFiltradas.filter(r => 
      r.tipo_habitacion.toLowerCase() === req.query.tipo_habitacion.toLowerCase()
    );
  }

  // Filtrar por estado
  if (req.query.estado) {
    reservasFiltradas = reservasFiltradas.filter(r => 
      r.estado.toLowerCase() === req.query.estado.toLowerCase()
    );
  }

  // Filtrar por número de huéspedes
  if (req.query.num_huespedes) {
    const numHuespedes = parseInt(req.query.num_huespedes);
    reservasFiltradas = reservasFiltradas.filter(r => 
      r.num_huespedes === numHuespedes
    );
  }

  // Filtrar por rango de fechas
  if (req.query.fecha_inicio && req.query.fecha_fin) {
    reservasFiltradas = reservasFiltradas.filter(r => {
      // Una reserva está en el rango si:
      // - Su fecha_inicio está dentro del rango, O
      // - Su fecha_fin está dentro del rango, O
      // - El rango está completamente dentro de la reserva
      return (r.fecha_inicio >= req.query.fecha_inicio && 
              r.fecha_inicio <= req.query.fecha_fin) ||
            (r.fecha_fin >= req.query.fecha_inicio && 
              r.fecha_fin <= req.query.fecha_fin) ||
            (r.fecha_inicio <= req.query.fecha_inicio && 
              r.fecha_fin >= req.query.fecha_fin);
    });
  }

  res.json({
    total: reservasFiltradas.length,
    reservas: reservasFiltradas
  });
};

// Crear una nueva reserva
const crearReserva = (req, res) => {
  // Validar campos requeridos
  if (!req.body.hotel || !req.body.tipo_habitacion || 
      !req.body.fecha_inicio || !req.body.fecha_fin ||
      !req.body.num_huespedes || !req.body.cliente || !req.body.precio) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios',
      campos_requeridos: [
        'hotel',
        'tipo_habitacion',
        'fecha_inicio',
        'fecha_fin',
        'num_huespedes',
        'cliente',
        'precio'
      ]
    });
  }

  // Validar formato de fechas (YYYY-MM-DD)
  const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!fechaRegex.test(req.body.fecha_inicio) || !fechaRegex.test(req.body.fecha_fin)) {
    return res.status(400).json({
      error: 'Formato de fecha inválido. Use YYYY-MM-DD'
    });
  }

  // Validar que fecha_inicio sea anterior a fecha_fin
  if (new Date(req.body.fecha_inicio) >= new Date(req.body.fecha_fin)) {
    return res.status(400).json({
      error: 'La fecha de inicio debe ser anterior a la fecha de fin'
    });
  }

  // Validar que las fechas no sean del pasado (opcional)
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  if (new Date(req.body.fecha_inicio) < hoy) {
    return res.status(400).json({
      error: 'La fecha de inicio no puede ser en el pasado'
    });
  }

  // Validar número de huéspedes
  if (req.body.num_huespedes < 1 || !Number.isInteger(req.body.num_huespedes)) {
    return res.status(400).json({
      error: 'El número de huéspedes debe ser un entero mayor a 0'
    });
  }

  // Validar precio
  if (req.body.precio < 0 || typeof req.body.precio !== 'number') {
    return res.status(400).json({
      error: 'El precio debe ser un número positivo'
    });
  }

  // Validar estado (si se proporciona)
  const estadosValidos = ['pendiente', 'confirmada', 'cancelada'];
  if (req.body.estado && !estadosValidos.includes(req.body.estado)) {
    return res.status(400).json({
      error: 'Estado inválido',
      estados_validos: estadosValidos
    });
  }

  const nuevaReserva = {
    id: idContador++,
    hotel: req.body.hotel.trim(),
    tipo_habitacion: req.body.tipo_habitacion.trim(),
    num_huespedes: req.body.num_huespedes,
    fecha_inicio: req.body.fecha_inicio,
    fecha_fin: req.body.fecha_fin,
    estado: req.body.estado || "pendiente",
    cliente: {
      nombre: req.body.cliente.nombre?.trim(),
      email: req.body.cliente.email?.trim(),
      telefono: req.body.cliente.telefono?.trim()
    },
    precio: req.body.precio,
    fecha_creacion: new Date().toISOString().split('T')[0]
  };

  reservas.push(nuevaReserva);
  res.status(201).json({
    mensaje: 'Reserva creada exitosamente',
    reserva: nuevaReserva
  });
};

// Obtener una reserva por ID
const obtenerReservaPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const reserva = reservas.find(r => r.id === id);

  if (!reserva) {
    return res.status(404).json({
      error: 'Reserva no encontrada'
    });
  }

  res.json(reserva);
};

// Actualizar una reserva
const actualizarReserva = (req, res) => {
  const id = parseInt(req.params.id);
  const indice = reservas.findIndex(r => r.id === id);

  if (indice === -1) {
    return res.status(404).json({
      error: 'Reserva no encontrada'
    });
  }

  // Validar fechas si se proporcionan
  if (req.body.fecha_inicio || req.body.fecha_fin) {
    const fechaInicio = req.body.fecha_inicio || reservas[indice].fecha_inicio;
    const fechaFin = req.body.fecha_fin || reservas[indice].fecha_fin;
    
    // Validar formato de fechas
    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if ((req.body.fecha_inicio && !fechaRegex.test(fechaInicio)) || 
        (req.body.fecha_fin && !fechaRegex.test(fechaFin))) {
      return res.status(400).json({
        error: 'Formato de fecha inválido. Use YYYY-MM-DD'
      });
    }
    
    if (new Date(fechaInicio) >= new Date(fechaFin)) {
      return res.status(400).json({
        error: 'La fecha de inicio debe ser anterior a la fecha de fin'
      });
    }
  }

  // Validar estado si se proporciona
  if (req.body.estado) {
    const estadosValidos = ['pendiente', 'confirmada', 'cancelada'];
    if (!estadosValidos.includes(req.body.estado)) {
      return res.status(400).json({
        error: 'Estado inválido',
        estados_validos: estadosValidos
      });
    }
  }

  // Validar número de huéspedes si se proporciona
  if (req.body.num_huespedes !== undefined) {
    if (req.body.num_huespedes < 1 || !Number.isInteger(req.body.num_huespedes)) {
      return res.status(400).json({
        error: 'El número de huéspedes debe ser un entero mayor a 0'
      });
    }
  }

  // Validar precio si se proporciona
  if (req.body.precio !== undefined) {
    if (req.body.precio < 0 || typeof req.body.precio !== 'number') {
      return res.status(400).json({
        error: 'El precio debe ser un número positivo'
      });
    }
  }

  // Actualizar solo los campos que vienen en el body
  reservas[indice] = {
    ...reservas[indice],
    ...req.body,
    id: reservas[indice].id, // No permitir cambiar el ID
    fecha_creacion: reservas[indice].fecha_creacion // No cambiar fecha creación
  };

  res.json({
    mensaje: 'Reserva actualizada exitosamente',
    reserva: reservas[indice]
  });
};
// Eliminar una reserva
const eliminarReserva = (req, res) => {
  const id = parseInt(req.params.id);
  const indice = reservas.findIndex(r => r.id === id);

  if (indice === -1) {
    return res.status(404).json({
      error: 'Reserva no encontrada'
    });
  }

  const reservaEliminada = reservas.splice(indice, 1)[0];

  res.json({
    mensaje: 'Reserva eliminada exitosamente',
    reserva: reservaEliminada
  });
};

module.exports = {
  obtenerTodasReservas,
  crearReserva,
  obtenerReservaPorId,
  actualizarReserva,
  eliminarReserva
};
