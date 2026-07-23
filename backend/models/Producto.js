const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  descripcion: {
    type: String,
    required: true
  },
  precio: {
    type: Number,
    required: true,
    min: 0
  },
  categoria: {
    type: String,
    enum: ['Cocadas', 'Bocadillos', 'Arequipe', 'Obleas', 'Panelitas', 'Tradicionales'],
    required: true
  },
  region: {
    type: String,
    enum: ['Costa', 'Andina', 'Pacífica', 'Orinoquía', 'Amazonía'],
    required: true
  },
  imagen: {
    type: String,
    default: 'https://via.placeholder.com/300x300?text=Dulce+Colombiano'
  },
  stock: {
    type: Number,
    default: 100
  },
  ingredientes: [String],
  peso: {
    type: String,
    default: '250g'
  },
  disponible: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Producto', productoSchema);