import { FaFacebookF, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'

function Footer() {
  const currentYear = new Date().getFullYear()

  // Número virtual de WhatsApp (ejemplo)
  const whatsappNumber = '+573001234567'
  const whatsappMessage = 'Hola, me interesan los dulces típicos colombianos. ¿Puedes enviarme el catálogo?'

  return (
    <footer className="footer" id="contacto">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Información de la empresa */}
          <div className="footer-section">
            <div className="footer-brand">
              <span className="footer-logo">🍬</span>
              <div>
                <h3>Dulces El Paraíso</h3>
                <span>S.A.S</span>
              </div>
            </div>
            <p className="footer-description">
              Más de 20 años endulzando los hogares colombianos con productos 
              artesanales elaborados con amor y tradición.
            </p>
            <div className="footer-social">
              <a 
                href="https://facebook.com/dulceselparaiso" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link facebook"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://instagram.com/dulceselparaiso" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link instagram"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link whatsapp"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Categorías */}
          <div className="footer-section">
            <h4>Categorías</h4>
            <ul className="footer-links">
              <li><a href="#productos">Cocadas</a></li>
              <li><a href="#productos">Bocadillos</a></li>
              <li><a href="#productos">Arequipe</a></li>
              <li><a href="#productos">Obleas</a></li>
              <li><a href="#productos">Tradicionales</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="footer-section">
            <h4>Contacto</h4>
            <ul className="footer-contact">
              <li>
                <FaMapMarkerAlt />
                <span>Calle 123 # 45-67, Bogotá D.C., Colombia</span>
              </li>
              <li>
                <FaPhone />
                <span>(601) 123-4567</span>
              </li>
              <li>
                <FaWhatsapp />
                <span>+57 300 123 4567</span>
              </li>
              <li>
                <FaEnvelope />
                <span>info@dulceselparaiso.com</span>
              </li>
            </ul>
          </div>

          {/* Horario */}
          <div className="footer-section">
            <h4>Horario de Atención</h4>
            <ul className="footer-hours">
              <li>
                <span>Lunes - Viernes:</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
              <li>
                <span>Sábados:</span>
                <span>9:00 AM - 4:00 PM</span>
              </li>
              <li>
                <span>Domingos:</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Dulces El Paraíso S.A.S. NIT: 901.234.567-8</p>
          <p>Todos los derechos reservados | Hecho con ❤️ en Colombia</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: linear-gradient(135deg, #1D3557 0%, #2c4a6e 100%);
          color: white;
          padding: 4rem 2rem 1rem;
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .footer-logo {
          font-size: 3rem;
        }

        .footer-brand h3 {
          font-size: 1.3rem;
          margin: 0;
        }

        .footer-brand span {
          font-size: 0.8rem;
          opacity: 0.8;
          letter-spacing: 2px;
        }

        .footer-description {
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .footer-social {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          transition: all 0.3s;
          color: white;
        }

        .social-link.facebook {
          background: #1877F2;
        }

        .social-link.instagram {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
        }

        .social-link.whatsapp {
          background: #25D366;
        }

        .social-link:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        .footer-section h4 {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          color: #F77F00;
        }

        .footer-links {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 0.8rem;
        }

        .footer-links a {
          color: rgba(255,255,255,0.8);
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: #F77F00;
        }

        .footer-contact {
          list-style: none;
        }

        .footer-contact li {
          display: flex;
          align-items: flex-start;
          gap: 0.8rem;
          margin-bottom: 1rem;
          color: rgba(255,255,255,0.8);
        }

        .footer-contact svg {
          color: #F77F00;
          margin-top: 0.2rem;
          flex-shrink: 0;
        }

        .footer-hours {
          list-style: none;
        }

        .footer-hours li {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.8rem;
          color: rgba(255,255,255,0.8);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 2rem;
          text-align: center;
          color: rgba(255,255,255,0.6);
        }

        .footer-bottom p {
          margin: 0.5rem 0;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer