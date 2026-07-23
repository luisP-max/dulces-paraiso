const express = require('express');
const router = express.Router();
const Pedido = require('../models/Pedido');

// POST crear pedido
router.post('/', async (req, res) => {
  try {
    const { cliente, items, notas } = req.body;
    
    // Calcular total
    const total = items.reduce((sum, item) => sum + (item.precioUnitario * item.cantidad), 0);
    
    const nuevoPedido = new Pedido({
      cliente,
      items,
      total,
      notas
    });
    
    await nuevoPedido.save();
    res.status(201).json({ 
      mensaje: 'Pedido creado exitosamente', 
      pedido: nuevoPedido,
      numeroPedido: nuevoPedido._id.toString().slice(-6).toUpperCase()
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear pedido', error: error.message });
  }
});

// GET pedidos por teléfono
router.get('/cliente/:telefono', async (req, res) => {
  try {
    const pedidos = await Pedido.find({ 'cliente.telefono': req.params.telefono })
      .populate('items.producto', 'nombre imagen')
      .sort({ createdAt: -1 });
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar pedidos', error: error.message });
  }
});

module.exports = router;