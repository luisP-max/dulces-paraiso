import { FaArrowDown } from 'react-icons/fa'

function Hero() {
  const scrollToProductos = () => {
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">🏆 Más de 20 años de tradición</div>
        <h1 className="hero-title">
          Dulces Típicos <span className="highlight">Colombianos</span>
        </h1>
        <p className="hero-subtitle">
          Descubre el auténtico sabor de nuestra tierra. Cocadas, bocadillos, arequipe y más, 
          elaborados artesanalmente con recetas tradicionales.
        </p>
        <div className="hero-features">
          <div className="feature">
            <span className="feature-icon">🥥</span>
            <span>100% Naturales</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👨‍🍳</span>
            <span>Hechos a Mano</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🇨🇴</span>
            <span>Producto Local</span>
          </div>
        </div>
        <button className="hero-cta" onClick={scrollToProductos}>
          Ver Productos <FaArrowDown />
        </button>
      </div>
      <div className="hero-image">
        <div className="hero-circle">
          <span className="hero-emoji">🍭</span>
        </div>
        <div className="floating-items">
          <span className="float-item" style={{ animationDelay: '0s' }}>🥥</span>
          <span className="float-item" style={{ animationDelay: '0.5s' }}>🍬</span>
          <span className="float-item" style={{ animationDelay: '1s' }}>🍯</span>
          <span className="float-item" style={{ animationDelay: '1.5s' }}>🌴</span>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #F1FAEE 0%, #fff 50%, #F1FAEE 100%);
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(230,57,70,0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        .hero-content {
          max-width: 600px;
          z-index: 1;
        }

        .hero-badge {
          display: inline-block;
          background: #06A77D;
          color: white;
          padding: 0.5rem 1.2rem;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          color: #1D3557;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .hero-title .highlight {
          color: #E63946;
          position: relative;
        }

        .hero-title .highlight::after {
          content: '';
          position: absolute;
          bottom: 5px;
          left: 0;
          width: 100%;
          height: 12px;
          background: rgba(230,57,70,0.2);
          z-index: -1;
          border-radius: 4px;
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: #555;
          margin-bottom: 2rem;
          line-height: 1.8;
        }

        .hero-features {
          display: flex;
          gap: 2rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          color: #1D3557;
        }

        .feature-icon {
          font-size: 1.5rem;
        }

        .hero-cta {
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          color: white;
          border: none;
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(230,57,70,0.3);
        }

        .hero-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(230,57,70,0.4);
        }

        .hero-image {
          position: relative;
          margin-left: 4rem;
        }

        .hero-circle {
          width: 350px;
          height: 350px;
          background: linear-gradient(135deg, #E63946 0%, #F77F00 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 30px 60px rgba(230,57,70,0.3);
        }

        .hero-emoji {
          font-size: 8rem;
        }

        .floating-items {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .float-item {
          position: absolute;
          font-size: 2.5rem;
          animation: float 3s ease-in-out infinite;
        }

        .float-item:nth-child(1) { top: -20px; left: -30px; }
        .float-item:nth-child(2) { top: 50%; right: -40px; }
        .float-item:nth-child(3) { bottom: -10px; left: 20%; }
        .float-item:nth-child(4) { top: 20%; left: -50px; }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }

        @media (max-width: 968px) {
          .hero {
            flex-direction: column;
            text-align: center;
            padding: 3rem 1.5rem;
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-features {
            justify-content: center;
          }

          .hero-image {
            margin: 3rem 0 0 0;
          }

          .hero-circle {
            width: 250px;
            height: 250px;
          }

          .hero-emoji {
            font-size: 5rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero