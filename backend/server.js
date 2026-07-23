const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const conectarDB = require('./config/db');

// Cargar variables de entorno
dotenv.config();

// Conectar a MongoDB
conectarDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/productos', require('./routes/productos'));
app.use('/api/pedidos', require('./routes/pedidos'));

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API de Dulces El Paraíso S.A.S',
    version: '1.0.0',
    endpoints: {
      productos: '/api/productos',
      pedidos: '/api/pedidos'
    }
  });
});

// Datos iniciales de dulces colombianos
const seedDatabase = async () => {
  const Producto = require('./models/Producto');
  
  const productosIniciales = [
    {
      nombre: 'Cocada Blanca Artesanal',
      descripcion: 'Deliciosa cocada elaborada con coco fresco rallado, leche y azúcar. Receta tradicional de la costa atlántica.',
      precio: 2500,
      categoria: 'Cocadas',
      region: 'Costa',
      imagen: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      ingredientes: ['Coco fresco', 'Leche', 'Azúcar', 'Esencia de vainilla'],
      peso: '100g'
    },
    {
      nombre: 'Cocada Negra (Quemada)',
      descripcion: 'Cocada tradicional con panela, dando ese color característico y sabor caramelizado único.',
      precio: 2800,
      categoria: 'Cocadas',
      region: 'Costa',
      imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      ingredientes: ['Coco fresco', 'Panela', 'Leche', 'Clavos de olor'],
      peso: '100g'
    },
    {
      nombre: 'Bocadillo Veleño',
      descripcion: 'Auténtico bocadillo de guayaba de Vélez, Santander. Elaborado con guayaba pulpada y panela.',
      precio: 4500,
      categoria: 'Bocadillos',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1582058997066-9b6c2feefce8?w=400',
      ingredientes: ['Guayaba', 'Panela', 'Agua'],
      peso: '250g'
    },
    {
      nombre: 'Bocadillo con Queso',
      descripcion: 'Clásico combo colombiano: bocadillo de guayaba acompañado de queso campesino.',
      precio: 8500,
      categoria: 'Bocadillos',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      ingredientes: ['Guayaba', 'Panela', 'Queso campesino'],
      peso: '300g'
    },
    {
      nombre: 'Arequipe Tradicional',
      descripcion: 'Dulce de leche cremoso elaborado a fuego lento con leche fresca y azúcar. Textura suave y sabor intenso.',
      precio: 12000,
      categoria: 'Arequipe',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400',
      ingredientes: ['Leche entera', 'Azúcar', 'Bicarbonato'],
      peso: '500g'
    },
    {
      nombre: 'Arequipe de Cabra',
      descripcion: 'Arequipe artesanal elaborado con leche de cabra, más digestivo y con sabor característico.',
      precio: 18000,
      categoria: 'Arequipe',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400',
      ingredientes: ['Leche de cabra', 'Azúcar', 'Vainilla'],
      peso: '400g'
    },
    {
      nombre: 'Obleas con Arequipe',
      descripcion: 'Crujientes obleas de harina de trigo rellenas con generosa porción de arequipe.',
      precio: 3500,
      categoria: 'Obleas',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      ingredientes: ['Harina de trigo', 'Arequipe', 'Azúcar glass'],
      peso: '80g'
    },
    {
      nombre: 'Obleas con Arequipe y Queso',
      descripcion: 'Deliciosa combinación de obleas crujientes, arequipe cremoso y queso rallado.',
      precio: 4500,
      categoria: 'Obleas',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400',
      ingredientes: ['Harina de trigo', 'Arequipe', 'Queso mozzarella'],
      peso: '100g'
    },
    {
      nombre: 'Panelitas de Leche',
      descripcion: 'Dulces cuadrados de leche condensada y coco, típicos de la región paisa.',
      precio: 1800,
      categoria: 'Panelitas',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      ingredientes: ['Leche condensada', 'Coco', 'Azúcar'],
      peso: '50g'
    },
    {
      nombre: 'Dulce de Lechosa',
      descripcion: 'Trozos de lechosa (papaya) cocinados en almíbar de panela con canela y clavos.',
      precio: 6500,
      categoria: 'Tradicionales',
      region: 'Costa',
      imagen: 'https://images.unsplash.com/photo-1582058997066-9b6c2feefce8?w=400',
      ingredientes: ['Lechosa', 'Panela', 'Canela', 'Clavos'],
      peso: '400g'
    },
    {
      nombre: 'Dulce de Níspero',
      descripcion: 'Fruta de níspero conservada en almíbar, tradicional del altiplano cundiboyacense.',
      precio: 7200,
      categoria: 'Tradicionales',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1582058997066-9b6c2feefce8?w=400',
      ingredientes: ['Níspero', 'Azúcar', 'Agua', 'Limón'],
      peso: '350g'
    },
    {
      nombre: 'Dulce de Breva',
      descripcion: 'Higos verdes en almíbar, un clásico de la gastronomía colombiana.',
      precio: 6800,
      categoria: 'Tradicionales',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1582058997066-9b6c2feefce8?w=400',
      ingredientes: ['Brevas', 'Panela', 'Canela'],
      peso: '400g'
    },
    {
      nombre: 'Enyucado',
      descripcion: 'Pastel de yuca rallada con coco y queso, horneado a la perfección.',
      precio: 5500,
      categoria: 'Tradicionales',
      region: 'Costa',
      imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      ingredientes: ['Yuca', 'Coco', 'Queso', 'Huevos', 'Mantequilla'],
      peso: '200g'
    },
    {
      nombre: 'Manjar Blanco',
      descripcion: 'Dulce de leche más espeso y firme, ideal para postres y meriendas.',
      precio: 13500,
      categoria: 'Arequipe',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400',
      ingredientes: ['Leche', 'Azúcar', 'Maicena', 'Vainilla'],
      peso: '500g'
    },
    {
      nombre: 'Alegrías de Amaranto',
      descripcion: 'Dulce nutritivo de amaranto con miel de panela, tradicional indígena.',
      precio: 3200,
      categoria: 'Tradicionales',
      region: 'Andina',
      imagen: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
      ingredientes: ['Amaranto', 'Miel de panela', 'Limón'],
      peso: '80g'
    }
  ];

  try {
    const count = await Producto.countDocuments();
    if (count === 0) {
      await Producto.insertMany(productosIniciales);
      console.log('✅ Base de datos sembrada con dulces colombianos');
    }
  } catch (error) {
    console.error('❌ Error sembrando base de datos:', error);
  }
};

// Puerto
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  seedDatabase();
});