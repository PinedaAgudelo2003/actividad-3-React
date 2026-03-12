import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Articles = () => {
  const { agregarFavorito, quitarFavorito, favoritos, agregarCarrito } = useContext(ShopContext);

  // Artículos actualizados a productos oficiales de PlayStation
  const articulos = [
    {
      id: 1,
      nombre: "PlayStation 5 - Edición Digital",
      precio: 499990,
      descuento: 449990,
      imagen: "ps5-digital.jpg",
      descripcion: "Consola PlayStation 5 edición digital, 825GB SSD, 4K, 120fps",
      rating: 5,
      categoria: "CONSOLA"
    },
    {
      id: 2,
      nombre: "DualSense Wireless Controller",
      precio: 89990,
      descuento: 79990,
      imagen: "dualsense.jpg",
      descripcion: "Mando inalámbrico con feedback háptico y gatillos adaptativos",
      rating: 5,
      categoria: "ACCESORIO"
    },
    {
      id: 3,
      nombre: "Marvel's Spider-Man 2",
      precio: 89990,
      descuento: 71990,
      imagen: "spiderman2.jpg",
      descripcion: "Exclusivo de PS5 - Peter Parker y Miles Morales regresan",
      rating: 5,
      categoria: "JUEGO"
    },
    {
      id: 4,
      nombre: "God of War Ragnarök",
      precio: 89990,
      descuento: 69990,
      imagen: "godofwar.jpg",
      descripcion: "La épica conclusión de la saga nórdica de Kratos",
      rating: 5,
      categoria: "JUEGO"
    },
    {
      id: 5,
      nombre: "Pulse 3D Wireless Headset",
      precio: 129990,
      descuento: 109990,
      imagen: "pulse3d.jpg",
      descripcion: "Auriculares inalámbricos con audio 3D para PS5",
      rating: 4,
      categoria: "AUDIO"
    },
    {
      id: 6,
      nombre: "The Last of Us Part I",
      precio: 79990,
      descuento: 59990,
      imagen: "lastofus.jpg",
      descripcion: "Remake del clásico de Naughty Dog para PS5",
      rating: 5,
      categoria: "JUEGO"
    },
    {
      id: 7,
      nombre: "HD Camera para PS5",
      precio: 69990,
      descuento: 59990,
      imagen: "ps5-camera.jpg",
      descripcion: "Cámara HD con sensores duales para streaming",
      rating: 4,
      categoria: "ACCESORIO"
    },
    {
      id: 8,
      nombre: "Media Remote para PS5",
      precio: 39990,
      descuento: 34990,
      imagen: "ps5-remote.jpg",
      descripcion: "Control remoto para apps de streaming en PS5",
      rating: 4,
      categoria: "ACCESORIO"
    },
    {
      id: 9,
      nombre: "Horizon Forbidden West",
      precio: 89990,
      descuento: 67990,
      imagen: "horizon.jpg",
      descripcion: "Aventura épica de Aloy en el oeste prohibido",
      rating: 5,
      categoria: "JUEGO"
    },
    {
      id: 10,
      nombre: "DualSense Charging Station",
      precio: 39990,
      descuento: 34990,
      imagen: "dualsense-charger.jpg",
      descripcion: "Base de carga para 2 mandos DualSense",
      rating: 4,
      categoria: "ACCESORIO"
    }
  ];

  return (
    <section className="ps5-store-section py-5">
      <div className="container">
        
        {/* Cabecera PlayStation Store */}
        <div className="text-center mb-5">
          <h2 className="ps5-store-title">
            <span className="ps5-store-logo">◼</span>
            PLAYSTATION <span className="ps5-store-gradient">STORE</span>
          </h2>
          <div className="ps5-store-subtitle">
            <span className="ps5-store-badge">OFICIAL</span>
            <span className="ps5-store-count">{articulos.length} productos disponibles</span>
          </div>
          <div className="ps5-store-bar"></div>
        </div>

        <div className="row g-4">
          {articulos.map((articulo) => {
            const esFavorito = favoritos.some(f => f.id === articulo.id);
            const descuentoPorcentaje = Math.round(((articulo.precio - articulo.descuento) / articulo.precio) * 100);

            return (
              <div className="col-md-6 col-lg-3" key={articulo.id}>
                <div className="ps5-store-card">
                  
                  {/* Badge de categoría PS5 */}
                  <div className="ps5-category-badge" style={{
                    background: articulo.categoria === "CONSOLA" ? "#2d64e6" : 
                               articulo.categoria === "JUEGO" ? "#e62d64" : 
                               articulo.categoria === "ACCESORIO" ? "#64e62d" : "#e6a82d"
                  }}>
                    {articulo.categoria}
                  </div>

                  {/* Badge de descuento */}
                  <div className="ps5-discount-badge-store">
                    <span className="ps5-discount-number">-{descuentoPorcentaje}%</span>
                  </div>

                  {/* Botón favorito */}
                  <button
                    onClick={() =>
                      esFavorito
                        ? quitarFavorito(articulo.id)
                        : agregarFavorito(articulo)
                    }
                    className={`ps5-favorite-btn-store ${esFavorito ? 'active' : ''}`}
                  >
                    {esFavorito ? (
                      <FavoriteIcon sx={{ color: '#ff4d4d' }} />
                    ) : (
                      <FavoriteBorderIcon sx={{ color: '#fff' }} />
                    )}
                  </button>

                  {/* Imagen del producto */}
                  <div className="ps5-store-image-container">
                    <img
                      src={articulo.imagen.startsWith('http') 
                        ? articulo.imagen
                        : `/images/ps5/${articulo.imagen}`
                      }
                      className="ps5-store-image"
                      alt={articulo.nombre}
                      onError={(e) => {
                        e.target.src = '/images/ps5/placeholder.jpg';
                      }}
                    />
                    <div className="ps5-image-overlay-store"></div>
                  </div>

                  <div className="ps5-store-content">
                    
                    {/* Título y descripción */}
                    <h3 className="ps5-store-product-title">{articulo.nombre}</h3>
                    <p className="ps5-store-product-desc">{articulo.descripcion}</p>

                    {/* Rating */}
                    <div className="ps5-store-rating">
                      <div className="ps5-stars-store">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`ps5-star-store ${i < articulo.rating ? 'filled' : ''}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="ps5-rating-text-store">({articulo.rating}/5)</span>
                    </div>

                    {/* Precios */}
                    <div className="ps5-store-prices">
                      <div className="ps5-old-price-store">
                        <span className="ps5-old-price-label">Antes:</span>
                        <span className="ps5-old-price-value">${articulo.precio.toLocaleString()}</span>
                      </div>
                      <div className="ps5-current-price-store">
                        <span className="ps5-price-currency-store">$</span>
                        <span className="ps5-price-amount-store">{articulo.descuento.toLocaleString()}</span>
                      </div>
                      <div className="ps5-save-badge">
                        Ahorras ${(articulo.precio - articulo.descuento).toLocaleString()}
                      </div>
                    </div>

                    {/* Botón de compra */}
                    <button
                      className="ps5-store-buy-btn"
                      onClick={() => agregarCarrito(articulo)}
                    >
                      <span className="ps5-btn-icon">🛒</span>
                      <span className="ps5-btn-text">AÑADIR AL CARRITO</span>
                      <span className="ps5-btn-glow-store"></span>
                    </button>

                    {/* PS Plus badge (solo para juegos) */}
                    {articulo.categoria === "JUEGO" && (
                      <div className="ps5-plus-badge-store">
                        <span className="ps5-plus-icon">⭐</span>
                        <span>Disponible en PS Plus</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Efecto de luz */}
                  <div className="ps5-store-glow-effect"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sección de PlayStation Plus */}
        <div className="ps5-plus-section mt-5">
          <div className="ps5-plus-banner">
            <div className="ps5-plus-content">
              <div className="ps5-plus-logo">
                <span className="ps5-plus-symbol">◼</span>
                <span>PS PLUS</span>
              </div>
              <h4>Únete a PlayStation Plus</h4>
              <p>Juegos mensuales, descuentos exclusivos y multiplayer online</p>
              <button className="ps5-plus-cta">
                DESCUBRIR MÁS
              </button>
            </div>
            <div className="ps5-plus-decoration"></div>
          </div>
        </div>

      </div>
    </section>
  );
};