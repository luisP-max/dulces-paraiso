import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa'

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [carrito] = useState(0)

  const toggleMenu = () => setMenuAbierto(!menuAbierto)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🍬</span>
          <div className="logo-text">
            <span className="logo-main">Dulces El Paraíso</span>
            <span className="logo-sub">S.A.S</span>
          </div>
        </Link>

        <div className={`navbar-menu ${menuAbierto ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuAbierto(false)}>
            Inicio
          </Link>
          <Link to="/#productos" className="nav-link" onClick={() => setMenuAbierto(false)}>
            Productos
          </Link>
          <Link to="/#nosotros" className="nav-link" onClick={() => setMenuAbierto(false)}>
            Nosotros
          </Link>
          <Link to="/#contacto" className="nav-link" onClick={() => setMenuAbierto(false)}>
            Contacto
          </Link>
        </div>

        <div className="navbar-actions">
          <button className="cart-btn">
            <FaShoppingCart />
            {carrito > 0 && <span className="cart-badge">{carrito}</span>}
          </button>
          <button className="menu-toggle" onClick={toggleMenu}>
            {menuAbierto ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          padding: 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 20px rgba(0,0,0,0.15);
        }

        .navbar-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0.8rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
        }

        .logo-icon {
          font-size: 2.5rem;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .logo-main {
          font-size: 1.4rem;
          font-weight: 700;
        }

        .logo-sub {
          font-size: 0.75rem;
          opacity: 0.9;
          letter-spacing: 2px;
        }

        .navbar-menu {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          color: white;
          font-weight: 500;
          padding: 0.5rem 1rem;
          border-radius: 25px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cart-btn {
          background: white;
          border: none;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          color: #E63946;
          position: relative;
          transition: transform 0.3s;
        }

        .cart-btn:hover {
          transform: scale(1.1);
        }

        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #1D3557;
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
        }

        @media (max-width: 768px) {
          .menu-toggle {
            display: block;
          }

          .navbar-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            padding: 2rem 0;
          }

          .navbar-menu.active {
            left: 0;
          }

          .nav-link {
            padding: 1rem;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar