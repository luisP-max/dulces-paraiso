import { Link } from 'react-router-dom'
import { FaShoppingCart, FaEye } from 'react-icons/fa'

function ProductoCard({ producto }) {
  // Formatear precio en pesos colombianos
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(precio)
  }

  return (
    <div className="producto-card">
      <div className="producto-imagen-container">
        <img 
          src={producto.imagen} 
          alt={producto.nombre}
          className="producto-imagen"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=Dulce+Colombiano'
          }}
        />
        <div className="producto-overlay">
          <Link to={`/producto/${producto._id}`} className="overlay-btn">
            <FaEye /> Ver detalle
          </Link>
        </div>
        <div className="producto-region">{producto.region}</div>
      </div>
      
      <div className="producto-info">
        <span className="producto-categoria">{producto.categoria}</span>
        <h3 className="producto-nombre">{producto.nombre}</h3>
        <p className="producto-descripcion">{producto.descripcion.slice(0, 80)}...</p>
        
        <div className="producto-footer">
          <div className="producto-precio">
            <span className="precio-valor">{formatearPrecio(producto.precio)}</span>
            <span className="precio-peso">COP</span>
          </div>
          <span className="producto-peso">{producto.peso}</span>
        </div>
        
        <button className="btn-agregar">
          <FaShoppingCart /> Agregar al carrito
        </button>
      </div>

      <style>{`
        .producto-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .producto-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .producto-imagen-container {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .producto-imagen {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .producto-card:hover .producto-imagen {
          transform: scale(1.1);
        }

        .producto-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .producto-card:hover .producto-overlay {
          opacity: 1;
        }

        .overlay-btn {
          background: white;
          color: #E63946;
          padding: 0.8rem 1.5rem;
          border-radius: 25px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transform: translateY(20px);
          transition: transform 0.3s;
        }

        .producto-card:hover .overlay-btn {
          transform: translateY(0);
        }

        .producto-region {
          position: absolute;
          top: 15px;
          left: 15px;
          background: #06A77D;
          color: white;
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .producto-info {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .producto-categoria {
          color: #F77F00;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .producto-nombre {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1D3557;
          margin: 0.5rem 0;
          line-height: 1.3;
        }

        .producto-descripcion {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 1rem;
          flex: 1;
        }

        .producto-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #eee;
        }

        .producto-precio {
          display: flex;
          flex-direction: column;
        }

        .precio-valor {
          font-size: 1.4rem;
          font-weight: 700;
          color: #E63946;
        }

        .precio-peso {
          font-size: 0.75rem;
          color: #888;
        }

        .producto-peso {
          background: #F1FAEE;
          color: #1D3557;
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .btn-agregar {
          width: 100%;
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          color: white;
          border: none;
          padding: 0.9rem;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }

        .btn-agregar:hover {
          transform: scale(1.02);
          box-shadow: 0 5px 20px rgba(230,57,70,0.3);
        }
      `}</style>
    </div>
  )
}

export default ProductoCard