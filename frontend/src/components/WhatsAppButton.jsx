import { FaWhatsapp } from 'react-icons/fa'

function WhatsAppButton() {
  // Número virtual colombiano
  const whatsappNumber = '+573001234567'
  const message = '¡Hola! 👋 Me interesa comprar dulces típicos colombianos. ¿Me puedes enviar más información?'

  return (
    <>
      <a 
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp />
      </a>

      <style>{`
        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 65px;
          height: 65px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          color: white;
          box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4);
          transition: all 0.3s ease;
          z-index: 1000;
          animation: pulse-whatsapp 2s infinite;
        }

        .whatsapp-float:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 30px rgba(37, 211, 102, 0.6);
        }

        @keyframes pulse-whatsapp {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.7);
          }
          70% {
            box-shadow: 0 0 0 20px rgba(37, 211, 102, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }

        @media (max-width: 768px) {
          .whatsapp-float {
            width: 55px;
            height: 55px;
            font-size: 1.8rem;
            bottom: 20px;
            right: 20px;
          }
        }
      `}</style>
    </>
  )
}

export default WhatsAppButton