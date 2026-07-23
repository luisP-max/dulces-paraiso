import { useState, useEffect } from 'react'
import axios from 'axios'
import ProductoCard from './ProductoCard'
import { FaSpinner } from 'react-icons/fa'

function ProductosGrid() {
  const [productos, setProductos] = useState([])
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [cargando, setCargando] = useState(true)

  const categorias = ['Todos', 'Cocadas', 'Bocadillos', 'Arequipe', 'Obleas', 'Panelitas', 'Tradicionales']

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const url = categoriaActiva === 'Todos' 
          ? '/api/productos' 
          : `/api/productos?categoria=${categoriaActiva}`
        const { data } = await axios.get(url)
        setProductos(data)
      } catch (error) {
        console.error('Error cargando productos:', error)
      } finally {
        setCargando(false)
      }
    }
    
    fetchProductos()
  }, [categoriaActiva])

  return (
    <section id="productos" className="productos-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Nuestros Productos</span>
          <h2 className="section-title">Dulces Artesanales Colombianos</h2>
          <p className="section-subtitle">
            Precios en pesos colombianos (COP). Envíos a todo el país.
          </p>
        </div>

        <div className="categorias-filter">
          {categorias.map(cat => (
            <button
              key={cat}
              className={`categoria-btn ${categoriaActiva === cat ? 'active' : ''}`}
              onClick={() => setCategoriaActiva(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {cargando ? (
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Cargando dulces...</p>
          </div>
        ) : (
          <div className="productos-grid">
            {productos.map(producto => (
              <ProductoCard key={producto._id} producto={producto} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .productos-section {
          padding: 5rem 2rem;
          background: #fafafa;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-badge {
          display: inline-block;
          background: #F77F00;
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .section-title {
          font-size: 2.5rem;
          color: #1D3557;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          color: #666;
          font-size: 1.1rem;
        }

        .categorias-filter {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .categoria-btn {
          background: white;
          border: 2px solid #ddd;
          padding: 0.7rem 1.5rem;
          border-radius: 25px;
          font-size: 0.95rem;
          font-weight: 500;
          color: #555;
          transition: all 0.3s;
        }

        .categoria-btn:hover {
          border-color: #E63946;
          color: #E63946;
        }

        .categoria-btn.active {
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          border-color: transparent;
          color: white;
        }

        .loading-container {
          text-align: center;
          padding: 4rem;
          color: #666;
        }

        .spinner {
          font-size: 3rem;
          color: #E63946;
          animation: spin 1s linear infinite;
          margin-bottom: 1rem;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .productos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 1.8rem;
          }

          .productos-section {
            padding: 3rem 1rem;
          }
        }
      `}</style>
    </section>
  )
}

export default ProductosGrid