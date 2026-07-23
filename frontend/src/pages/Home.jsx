import Hero from '../components/Hero'
import ProductosGrid from '../components/ProductosGrid'

function Home() {
  return (
    <>
      <Hero />
      <ProductosGrid />
      
      {/* Sección Nosotros */}
      <section id="nosotros" className="nosotros-section">
        <div className="nosotros-container">
          <div className="nosotros-content">
            <span className="section-badge">Nuestra Historia</span>
            <h2>Tradición Colombiana Desde 2004</h2>
            <p>
              Dulces El Paraíso S.A.S nació en el corazón de Colombia con una misión clara: 
              preservar y compartir los sabores tradicionales de nuestra tierra. Cada dulce 
              es elaborado a mano por artesanos locales usando recetas transmitidas de 
              generación en generación.
            </p>
            <p>
              Trabajamos directamente con campesinos de la Costa, Andes, Pacífico y Amazonía 
              para traerte lo mejor de cada región. Nuestros ingredientes son 100% naturales, 
              sin conservantes artificiales.
            </p>
            <div className="stats">
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Años de experiencia</span>
              </div>
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Clientes felices</span>
              </div>
              <div className="stat">
                <span className="stat-number">15</span>
                <span className="stat-label">Departamentos</span>
              </div>
            </div>
          </div>
          <div className="nosotros-image">
            <div className="image-frame">
              <span className="nosotros-emoji">👨‍🍳</span>
            </div>
          </div>
        </div>

        <style>{`
          .nosotros-section {
            padding: 5rem 2rem;
            background: white;
          }

          .nosotros-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
          }

          .nosotros-content h2 {
            font-size: 2.2rem;
            color: #1D3557;
            margin: 1rem 0 1.5rem;
          }

          .nosotros-content p {
            color: #555;
            line-height: 1.8;
            margin-bottom: 1rem;
          }

          .stats {
            display: flex;
            gap: 3rem;
            margin-top: 2rem;
          }

          .stat {
            text-align: center;
          }

          .stat-number {
            display: block;
            font-size: 2.5rem;
            font-weight: 700;
            color: #E63946;
          }

          .stat-label {
            font-size: 0.9rem;
            color: #666;
          }

          .nosotros-image {
            display: flex;
            justify-content: center;
          }

          .image-frame {
            width: 350px;
            height: 350px;
            background: linear-gradient(135deg, #F1FAEE 0%, #E63946 100%);
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 20px 60px rgba(230,57,70,0.2);
          }

          .nosotros-emoji {
            font-size: 10rem;
          }

          @media (max-width: 968px) {
            .nosotros-container {
              grid-template-columns: 1fr;
              text-align: center;
            }

            .stats {
              justify-content: center;
            }

            .image-frame {
              width: 250px;
              height: 250px;
            }

            .nosotros-emoji {
              font-size: 6rem;
            }
          }
        `}</style>
      </section>
    </>
  )
}

export default Home