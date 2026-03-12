import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Content = () => {
  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  // Productos actualizados a PlayStation destacados
  const productos = [
    {
      id: 1,
      nombre: "PlayStation 5",
      precio: 599990,
      descuento: 549990,
      imagen: "ps5-console.jpg",
      rating: 5,
      categoria: "CONSOLA",
      destacado: true
    },
    {
      id: 2,
      nombre: "DualSense Wireless",
      precio: 89990,
      descuento: 79990,
      imagen: "dualsense.jpg",
      rating: 5,
      categoria: "MANDO",
      destacado: true
    },
    {
      id: 3,
      nombre: "Spider-Man 2",
      precio: 89990,
      descuento: 71990,
      imagen: "spiderman2.jpg",
      rating: 5,
      categoria: "JUEGO",
      destacado: true
    },
    {
      id: 4,
      nombre: "Pulse 3D Headset",
      precio: 129990,
      descuento: 109990,
      imagen: "pulse3d.jpg",
      rating: 4,
      categoria: "AUDIO",
      destacado: true
    }
  ];

  return (
    <>

      {/* HERO SECTION - ESTILO PLAYSTATION 5 */}
      <section className="ps5-hero-section">
        <div className="ps5-hero-background">
          <div className="ps5-hero-particles"></div>
        </div>
        
        <div className="container ps5-hero-container">
          <div className="row align-items-center min-vh-50">
            
            <div className="col-lg-6">
              {/* Badge PlayStation */}
              <div className="ps5-hero-badge">
                <span className="ps5-badge-icon">◼</span>
                <span className="ps5-badge-text">PLAYSTATION 5</span>
              </div>

              {/* Título principal */}
              <h1 className="ps5-hero-title">
                DESCUBRE LA <br />
                <span className="ps5-hero-gradient">NUEVA GENERACIÓN</span>
              </h1>

              {/* Descripción */}
              <p className="ps5-hero-description">
 Experimenta la potencia de PlayStation 5 con gráficos 4K, 
                carga ultrarrápida y una biblioteca de juegos exclusivos.
              </p>

              {/* Características */}
              <div className="ps5-hero-features">
                <div className="ps5-feature-item">
                  <span className="ps5-feature-icon">⚡</span>
                  <span>SSD Ultra Rápido</span>
                </div>
                <div className="ps5-feature-item">
                  <span className="ps5-feature-icon">🎮</span>
                  <span>120 fps</span>
                </div>
                <div className="ps5-feature-item">
                  <span className="ps5-feature-icon">🌐</span>
                  <span>4K Gaming</span>
                </div>
              </div>

              {/* Botones CTA */}
              <div className="ps5-hero-cta">
                <a href="#articulos" className="ps5-btn-primary">
                  <span>EXPLORAR PRODUCTOS</span>
                  <span className="ps5-btn-arrow">→</span>
                </a>
                <a href="#ofertas" className="ps5-btn-secondary">
                  <span>VER OFERTAS</span>
                </a>
              </div>

              {/* Estadísticas */}
              <div className="ps5-hero-stats">
                <div className="ps5-stat-item">
                  <span className="ps5-stat-number">50M+</span>
                  <span className="ps5-stat-label">Unidades vendidas</span>
                </div>
                <div className="ps5-stat-item">
                  <span className="ps5-stat-number">500+</span>
                  <span className="ps5-stat-label">Juegos disponibles</span>
                </div>
                <div className="ps5-stat-item">
                  <span className="ps5-stat-number">4K</span>
                  <span className="ps5-stat-label">Resolución</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              {/* Imagen de PS5 flotante */}
              <div className="ps5-hero-image-container">
                <img 
                  src="/images/ps5/ps5-hero.png" 
                  alt="PlayStation 5" 
                  className="ps5-hero-image"
                />
                <div className="ps5-hero-glow"></div>
                <div className="ps5-hero-shape-1"></div>
                <div className="ps5-hero-shape-2"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Wave decoration */}
        <div className="ps5-hero-wave">
          <svg viewBox="0 0 1440 320">
            <path fill="rgba(45,100,230,0.1)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>


      {/* PRODUCTOS DESTACADOS - ESTILO PS5 */}
      <section id="articulos" className="ps5-featured-section py-5">
        <div className="container">

          {/* Cabecera de sección */}
          <div className="text-center mb-5">
            <h2 className="ps5-featured-title">
              <span className="ps5-featured-icon">⭐</span>
              PRODUCTOS <span className="ps5-featured-gradient">DESTACADOS</span>
            </h2>
            <p className="ps5-featured-subtitle">
              Lo más vendido de PlayStation 5
            </p>
            <div className="ps5-featured-bar"></div>
          </div>

          <div className="row g-4">
            {productos.map((producto) => {
              const esFavorito = favoritos.some(f => f.id === producto.id);
              const descuentoPorcentaje = Math.round(((producto.precio - producto.descuento) / producto.precio) * 100);

              return (
                <div key={producto.id} className="col-md-6 col-lg-3">
                  <div className="ps5-featured-card">
                    
                    {/* Badge de categoría */}
                    <div className="ps5-featured-category" style={{
                      background: producto.categoria === "CONSOLA" ? "#2d64e6" : 
                                 producto.categoria === "MANDO" ? "#8a2be2" : 
                                 producto.categoria === "JUEGO" ? "#e62d64" : "#64e62d"
                    }}>
                      {producto.categoria}
                    </div>

                    {/* Badge de descuento */}
                    <div className="ps5-featured-discount">
                      -{descuentoPorcentaje}%
                    </div>

                    {/* Badge "DESTACADO" */}
                    {producto.destacado && (
                      <div className="ps5-featured-badge">
                        <span className="ps5-featured-star">⭐</span>
                        DESTACADO
                      </div>
                    )}

                    {/* Botón favorito */}
                    <button
                      onClick={() =>
                        esFavorito
                          ? quitarFavorito(producto.id)
                          : agregarFavorito(producto)
                      }
                      className={`ps5-featured-favorite ${esFavorito ? 'active' : ''}`}
                    >
                      {esFavorito ? (
                        <FavoriteIcon sx={{ color: '#ff4d4d', fontSize: 20 }} />
                      ) : (
                        <FavoriteBorderIcon sx={{ color: '#fff', fontSize: 20 }} />
                      )}
                    </button>

                    {/* Imagen del producto */}
                    <div className="ps5-featured-image-container">
                      <img
                        src={producto.imagen.startsWith('http') 
                          ? producto.imagen
                          : `/images/ps5/${producto.imagen}`
                        }
                        className="ps5-featured-image"
                        alt={producto.nombre}
                        onError={(e) => {
                          e.target.src = '/images/ps5/placeholder.jpg';
                        }}
                      />
                    </div>

                    <div className="ps5-featured-content">
                      
                      {/* Título */}
                      <h3 className="ps5-featured-product-title">{producto.nombre}</h3>

                      {/* Rating */}
                      <div className="ps5-featured-rating">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`ps5-featured-star-icon ${i < producto.rating ? 'filled' : ''}`}>
                            ★
                          </span>
                        ))}
                      </div>

                      {/* Precios */}
                      <div className="ps5-featured-prices">
                        <div className="ps5-featured-old-price">
                          <del>${producto.precio.toLocaleString()}</del>
                        </div>
                        <div className="ps5-featured-current-price">
                          <span className="ps5-featured-currency">$</span>
                          <span className="ps5-featured-amount">{producto.descuento.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Botón de compra */}
                      <button
                        className="ps5-featured-buy-btn"
                        onClick={() => agregarCarrito(producto)}
                      >
                        <span className="ps5-featured-btn-icon">🛒</span>
                        <span>AÑADIR AL CARRITO</span>
                      </button>
                    </div>
                    
                    {/* Efecto de luz */}
                    <div className="ps5-featured-glow"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Botón ver más */}
          <div className="text-center mt-5">
            <a href="/articles" className="ps5-featured-more-btn">
              VER TODOS LOS PRODUCTOS
              <span className="ps5-more-arrow">→</span>
            </a>
          </div>

        </div>
      </section>

    </>
  );
};

export default Content;