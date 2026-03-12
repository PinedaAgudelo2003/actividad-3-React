import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Offers = () => {
  const {
    agregarCarrito,
    agregarFavorito,
    quitarFavorito,
    favoritos
  } = useContext(ShopContext);

  // Ofertas actualizadas a productos PlayStation con descuentos
  const ofertas = [
    {
      id: 101,
      nombre: "PlayStation 5 Edición Digital",
      precio: 499990,
      descuento: 449990,
      imagen: "ps5-digital-oferta.jpg",
      descripcion: "Consola PS5 edición digital + 3 meses de PS Plus",
      rating: 5,
      categoria: "CONSOLA",
      ahorro: 50000
    },
    {
      id: 102,
      nombre: "DualSense + Charging Station",
      precio: 129990,
      descuento: 99990,
      imagen: "dualsense-bundle.jpg",
      descripcion: "Pack: Mando DualSense + Base de carga oficial",
      rating: 5,
      categoria: "BUNDLE",
      ahorro: 30000
    },
    {
      id: 103,
      nombre: "Marvel's Spider-Man 2",
      precio: 89990,
      descuento: 59990,
      imagen: "spiderman2-oferta.jpg",
      descripcion: "Edición Digital - Incluye traje bonus",
      rating: 5,
      categoria: "JUEGO",
      ahorro: 30000
    },
    {
      id: 104,
      nombre: "Pulse 3D Headset",
      precio: 129990,
      descuento: 99990,
      imagen: "pulse3d-oferta.jpg",
      descripcion: "Auriculares inalámbricos con audio 3D",
      rating: 4,
      categoria: "AUDIO",
      ahorro: 30000
    },
    {
      id: 105,
      nombre: "God of War Ragnarök",
      precio: 89990,
      descuento: 54990,
      imagen: "godofwar-oferta.jpg",
      descripcion: "Edición Estándar + Contenido exclusivo",
      rating: 5,
      categoria: "JUEGO",
      ahorro: 35000
    },
    {
      id: 106,
      nombre: "DualSense Edge",
      precio: 299990,
      descuento: 249990,
      imagen: "dualsense-edge.jpg",
      descripcion: "Mando profesional con componentes intercambiables",
      rating: 5,
      categoria: "ACCESORIO",
      ahorro: 50000
    },
    {
      id: 107,
      nombre: "PS5 + Spider-Man 2 Bundle",
      precio: 589990,
      descuento: 499990,
      imagen: "ps5-bundle.jpg",
      descripcion: "Consola PS5 + Marvel's Spider-Man 2",
      rating: 5,
      categoria: "BUNDLE",
      ahorro: 90000
    },
    {
      id: 108,
      nombre: "The Last of Us Part I",
      precio: 79990,
      descuento: 49990,
      imagen: "lastofus-oferta.jpg",
      descripcion: "Remake completo para PS5",
      rating: 5,
      categoria: "JUEGO",
      ahorro: 30000
    }
  ];

  return (
    <section className="ps5-offers-section py-5">
      <div className="container">
        
        {/* Cabecera de OFERTAS PlayStation */}
        <div className="text-center mb-5">
          <h2 className="ps5-offers-title">
            <span className="ps5-offers-icon">🔥</span>
            OFERTAS <span className="ps5-offers-gradient">FLASH</span>
          </h2>
          <div className="ps5-offers-subtitle">
            <span className="ps5-offers-badge">PS5</span>
            <span className="ps5-offers-count">Imperdibles por tiempo limitado</span>
          </div>
          <div className="ps5-offers-timer">
            <span className="ps5-timer-label">TERMINA EN:</span>
            <span className="ps5-timer-value">02 : 14 : 37</span>
          </div>
        </div>

        <div className="row g-4">
          {ofertas.map((producto) => {
            const esFavorito = favoritos.some(f => f.id === producto.id);
            const porcentaje = Math.round(
              ((producto.precio - producto.descuento) / producto.precio) * 100
            );
            const ahorro = producto.precio - producto.descuento;

            return (
              <div key={producto.id} className="col-md-6 col-lg-3">
                <div className="ps5-offer-card">
                  
                  {/* Badge de oferta especial */}
                  <div className="ps5-offer-badge">
                    <span className="ps5-offer-badge-text">OFERTA</span>
                    <span className="ps5-offer-badge-number">-{porcentaje}%</span>
                  </div>

                  {/* Badge de categoría */}
                  <div className="ps5-offer-category" style={{
                    background: producto.categoria === "CONSOLA" ? "#2d64e6" : 
                               producto.categoria === "JUEGO" ? "#e62d64" : 
                               producto.categoria === "BUNDLE" ? "#8a2be2" : "#64e62d"
                  }}>
                    {producto.categoria}
                  </div>

                  {/* Botón favorito */}
                  <button
                    onClick={() =>
                      esFavorito
                        ? quitarFavorito(producto.id)
                        : agregarFavorito(producto)
                    }
                    className={`ps5-offer-favorite-btn ${esFavorito ? 'active' : ''}`}
                  >
                    {esFavorito ? (
                      <FavoriteIcon sx={{ color: '#ff4d4d' }} />
                    ) : (
                      <FavoriteBorderIcon sx={{ color: '#fff' }} />
                    )}
                  </button>

                  {/* Imagen del producto */}
                  <div className="ps5-offer-image-container">
                    <img
                      src={producto.imagen.startsWith('http') 
                        ? producto.imagen
                        : `/images/ps5/${producto.imagen}`
                      }
                      loading="lazy"
                      className="ps5-offer-image"
                      alt={producto.nombre}
                      onError={(e) => {
                        e.target.src = '/images/ps5/placeholder.jpg';
                      }}
                    />
                    <div className="ps5-offer-image-overlay"></div>
                  </div>

                  <div className="ps5-offer-content">
                    
                    {/* Título y descripción */}
                    <h3 className="ps5-offer-title">{producto.nombre}</h3>
                    <p className="ps5-offer-desc">{producto.descripcion}</p>

                    {/* Rating */}
                    <div className="ps5-offer-rating">
                      <div className="ps5-offer-stars">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`ps5-offer-star ${i < producto.rating ? 'filled' : ''}`}>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Precios con estilo oferta */}
                    <div className="ps5-offer-prices">
                      <div className="ps5-offer-old-price">
                        <span className="ps5-old-price-label">Antes:</span>
                        <span className="ps5-old-price-value">${producto.precio.toLocaleString()}</span>
                      </div>
                      
                      <div className="ps5-offer-current-price">
                        <span className="ps5-offer-currency">$</span>
                        <span className="ps5-offer-amount">{producto.descuento.toLocaleString()}</span>
                      </div>

                      {/* Badge de ahorro */}
                      <div className="ps5-offer-save-badge">
                        <span className="ps5-save-icon">⚡</span>
                        <span>Ahorras ${ahorro.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Botón de compra */}
                    <button
                      className="ps5-offer-buy-btn"
                      onClick={() => agregarCarrito(producto)}
                    >
                      <span className="ps5-offer-btn-icon">🛒</span>
                      <span className="ps5-offer-btn-text">APROVECHAR OFERTA</span>
                      <span className="ps5-offer-btn-glow"></span>
                    </button>

                    {/* Garantía PS5 */}
                    <div className="ps5-offer-guarantee">
                      <span className="ps5-guarantee-icon">✓</span>
                      <span>Garantía PlayStation 5</span>
                    </div>
                  </div>
                  
                  {/* Efecto de luz */}
                  <div className="ps5-offer-glow-effect"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner de ofertas especiales */}
        <div className="ps5-offer-banner mt-5">
          <div className="ps5-banner-content">
            <div className="ps5-banner-left">
              <span className="ps5-banner-plus">PS PLUS</span>
              <h3>OFERTAS EXCLUSIVAS PARA MIEMBROS</h3>
              <p>Hasta 20% de descuento adicional en juegos seleccionados</p>
            </div>
            <div className="ps5-banner-right">
              <button className="ps5-banner-btn">
                ACTIVAR AHORA
              </button>
            </div>
          </div>
          <div className="ps5-banner-decoration"></div>
        </div>

      </div>
    </section>
  );
};

export default Offers;