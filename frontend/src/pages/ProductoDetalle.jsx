import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { FaArrowLeft, FaShoppingCart, FaWhatsapp, FaSpinner } from 'react-icons/fa'

function ProductoDetalle() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const { data } = await axios.get(`/api/productos/${id}`)
        setProducto(data)
      } catch (error) {
        console.error('Error cargando producto:', error)
      } finally {
        setCargando(false)
      }
    }
    fetchProducto()
  }, [id])

  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(precio)
  }

  const calcularTotal = () => {
    if (!producto) return 0
    return formatearPrecio(producto.precio * cantidad)
  }

  const generarMensajeWhatsApp = () => {
    if (!producto) return ''
    return `Hola, quiero ordenar ${cantidad} unidad(es) de ${producto.nombre} (${formatearPrecio(producto.precio)} c/u). Total: ${calcularTotal()}. Por favor confirmar disponibilidad.`
  }

  if (cargando) {
    return (
      <div className="loading-page">
        <FaSpinner className="spinner" />
        <p>Cargando producto...</p>
      </div>
    )
  }

  if (!producto) {
    return (
      <div className="error-page">
        <h2>Producto no encontrado</h2>
        <Link to="/" className="btn-volver">
          <FaArrowLeft /> Volver a la tienda
        </Link>
      </div>
    )
  }

  return (
    <div className="producto-detalle">
      <div className="container">
        <Link to="/" className="btn-regresar">
          <FaArrowLeft /> Volver a productos
        </Link>

        <div className="detalle-grid">
          <div className="detalle-imagen">
            <img src={producto.imagen} alt={producto.nombre} />
            <div className="region-badge">{producto.region}</div>
          </div>

          <div className="detalle-info">
            <span className="categoria-tag">{producto.categoria}</span>
            <h1>{producto.nombre}</h1>
            <p className="descripcion">{producto.descripcion}</p>

            <div className="precio-container">
              <span className="precio-label">Precio unitario:</span>
              <span className="precio-valor">{formatearPrecio(producto.precio)}</span>
              <span className="precio-moneda">COP</span>
            </div>

            <div className="info-extra">
              <div className="info-item">
                <span className="info-label">Peso:</span>
                <span className="info-value">{producto.peso}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Stock:</span>
                <span className="info-value disponible">Disponible</span>
              </div>
            </div>

            <div className="ingredientes">
              <h4>Ingredientes:</h4>
              <div className="ingredientes-tags">
                {producto.ingredientes?.map((ing, idx) => (
                  <span key={idx} className="ingrediente-tag">{ing}</span>
                ))}
              </div>
            </div>

            <div className="cantidad-selector">
              <span>Cantidad:</span>
              <div className="cantidad-controls">
                <button 
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  disabled={cantidad <= 1}
                >-</button>
                <span>{cantidad}</span>
                <button onClick={() => setCantidad(cantidad + 1)}>+</button>
              </div>
            </div>

            <div className="total-compra">
              <span>Total:</span>
              <span className="total-valor">{calcularTotal()}</span>
            </div>

            <div className="acciones">
              <button className="btn-carrito">
                <FaShoppingCart /> Agregar al carrito
              </button>
              <a 
                href={`https://wa.me/+573001234567?text=${encodeURIComponent(generarMensajeWhatsApp())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp /> Pedir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .producto-detalle {
          padding: 2rem;
          min-height: 80vh;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .btn-regresar {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #666;
          margin-bottom: 2rem;
          transition: color 0.3s;
        }

        .btn-regresar:hover {
          color: #E63946;
        }

        .detalle-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.1);
        }

        .detalle-imagen {
          position: relative;
          height: 100%;
          min-height: 500px;
        }

        .detalle-imagen img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .region-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: #06A77D;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
        }

        .detalle-info {
          padding: 3rem;
        }

        .categoria-tag {
          color: #F77F00;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 1px;
        }

        .detalle-info h1 {
          font-size: 2rem;
          color: #1D3557;
          margin: 1rem 0;
        }

        .descripcion {
          color: #555;
          line-height: 1.8;
          margin-bottom: 2rem;
        }

        .precio-container {
          background: #F1FAEE;
          padding: 1.5rem;
          border-radius: 15px;
          margin-bottom: 1.5rem;
        }

        .precio-label {
          display: block;
          color: #666;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .precio-valor {
          font-size: 2.5rem;
          font-weight: 700;
          color: #E63946;
        }

        .precio-moneda {
          color: #888;
          margin-left: 0.5rem;
        }

        .info-extra {
          display: flex;
          gap: 2rem;
          margin-bottom: 1.5rem;
        }

        .info-item {
          display: flex;
          gap: 0.5rem;
        }

        .info-label {
          color: #888;
        }

        .info-value {
          font-weight: 600;
          color: #1D3557;
        }

        .info-value.disponible {
          color: #06A77D;
        }

        .ingredientes h4 {
          margin-bottom: 0.8rem;
          color: #1D3557;
        }

        .ingredientes-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .ingrediente-tag {
          background: #F1FAEE;
          padding: 0.4rem 0.8rem;
          border-radius: 15px;
          font-size: 0.85rem;
          color: #555;
        }

        .cantidad-selector {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .cantidad-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 2px solid #ddd;
          border-radius: 10px;
          padding: 0.3rem;
        }

        .cantidad-controls button {
          width: 35px;
          height: 35px;
          border: none;
          background: #E63946;
          color: white;
          border-radius: 8px;
          font-size: 1.2rem;
          transition: all 0.3s;
        }

        .cantidad-controls button:hover:not(:disabled) {
          background: #c1121f;
        }

        .cantidad-controls button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .cantidad-controls span {
          font-weight: 600;
          min-width: 30px;
          text-align: center;
        }

        .total-compra {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          background: #1D3557;
          border-radius: 15px;
          margin-bottom: 1.5rem;
        }

        .total-compra span:first-child {
          color: rgba(255,255,255,0.8);
        }

        .total-valor {
          font-size: 1.8rem;
          font-weight: 700;
          color: white;
        }

        .acciones {
          display: flex;
          gap: 1rem;
        }

        .btn-carrito, .btn-whatsapp {
          flex: 1;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }

        .btn-carrito {
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          color: white;
          border: none;
        }

        .btn-whatsapp {
          background: #25D366;
          color: white;
        }

        .btn-carrito:hover, .btn-whatsapp:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .loading-page, .error-page {
          min-height: 80vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        .spinner {
          font-size: 3rem;
          color: #E63946;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .btn-volver {
          background: #E63946;
          color: white;
          padding: 1rem 2rem;
          border-radius: 25px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @media (max-width: 968px) {
          .detalle-grid {
            grid-template-columns: 1fr;
          }

          .detalle-imagen {
            min-height: 300px;
          }

          .detalle-info {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  )
}

export default ProductoDetalle