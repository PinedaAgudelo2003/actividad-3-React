import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";

import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export const Mybuys = () => {
  const {
    carrito,
    quitarCarrito,
    agregarFavorito,
    quitarFavorito,
    favoritos,
    totalCarrito
  } = useContext(ShopContext);

  return (
    <section className="ps5-cart-section py-5">
      <div className="container">
        
        {/* Cabecera estilo PS5 */}
        <div className="text-center mb-5">
          <h2 className="ps5-cart-title">
            <span className="ps5-cart-icon">🛒</span>
            TU CARRITO <span className="ps5-cart-gradient">PLAYSTATION</span>
          </h2>
          <div className="ps5-cart-subtitle">
            <span className="ps5-cart-count">{carrito.length}</span> productos en tu carrito
          </div>
        </div>

        {carrito.length === 0 ? (
          <div className="ps5-empty-cart text-center">
            <div className="ps5-empty-cart-icon">
              <span className="ps5-empty-emoji">📦</span>
            </div>
            <h3 className="mt-4">Tu carrito está vacío</h3>
            <p className="ps5-cart-text-muted">
            Explora el catálogo de PlayStation y agrega los mejores juegos, consolas y accesorios.
            </p>
            <button className="ps5-cart-btn-outline mt-3">
              EXPLORAR CATÁLOGO
            </button>
          </div>
        ) : (
          <>
            <div className="row g-4">
              {carrito.map((producto) => {
                const esFavorito = favoritos.some(f => f.id === producto.id);
                const descuento = producto.descuento
                  ? producto.descuento
                  : producto.precio;
                const porcentaje = producto.descuento
                  ? Math.round(((producto.precio - producto.descuento) / producto.precio) * 100)
                  : 0;
                const rating = producto.rating || 4;

                return (
                  <div key={producto.id} className="col-md-6 col-lg-3">
                    <div className="ps5-cart-product-card">
                      
                      {/* Badge de descuento PS5 */}
                      {porcentaje > 0 && (
                        <div className="ps5-discount-badge">
                          <span className="ps5-discount-number">-{porcentaje}%</span>
                          <span className="ps5-discount-label">OFF</span>
                        </div>
                      )}

                      {/* Botón favorito estilo PS5 */}
                      <button
                        onClick={() =>
                          esFavorito
                            ? quitarFavorito(producto.id)
                            : agregarFavorito(producto)
                        }
                        className={`ps5-favorite-btn ${esFavorito ? 'active' : ''}`}
                      >
                        {esFavorito ? (
                          <FavoriteIcon sx={{ color: '#ff4d4d' }} />
                        ) : (
                          <FavoriteBorderIcon sx={{ color: '#fff' }} />
                        )}
                      </button>

                      {/* Imagen del producto (local) */}
                      <div className="ps5-cart-image-container">
                        <img
                          src={producto.imagen.startsWith('http') 
                            ? producto.imagen
                            : `/images/ps5/${producto.imagen || 'placeholder.jpg'}`
                          }
                          className="ps5-cart-product-image"
                          alt={producto.nombre}
                          onError={(e) => {
                            e.target.src = '/images/ps5/placeholder.jpg';
                          }}
                        />
                        <div className="ps5-image-overlay"></div>
                      </div>

                      <div className="ps5-cart-card-content">
                        <h3 className="ps5-cart-product-title">{producto.nombre}</h3>
                        
                        <p className="ps5-cart-product-desc">
                          {producto.descripcion}
                        </p>

                        {/* Rating estilo PS5 */}
                        <div className="ps5-rating-container">
                          <div className="ps5-stars">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`ps5-star ${i < rating ? 'filled' : ''}`}>
                                ★
                              </span>
                            ))}
                          </div>
                          <span className="ps5-rating-text">({rating}/5)</span>
                        </div>

                        {/* Precios */}
                        <div className="ps5-cart-price-container">
                          {producto.descuento && (
                            <div className="ps5-old-price">
                              <span className="ps5-old-price-label">Antes:</span>
                              <span className="ps5-old-price-value">${producto.precio.toLocaleString()}</span>
                            </div>
                          )}
                          <div className="ps5-current-price">
                            <span className="ps5-price-currency">$</span>
                            <span className="ps5-price-amount">{descuento.toLocaleString()}</span>
                            <span className="ps5-price-period">/unit</span>
                          </div>
                        </div>

                        {/* Botón eliminar */}
                        <div className="ps5-cart-actions">
                          <button
                            className="ps5-remove-btn"
                            onClick={() => quitarCarrito(producto.id)}
                          >
                            <DeleteIcon fontSize="small" className="me-2" />
                            ELIMINAR DEL CARRITO
                          </button>
                        </div>
                      </div>
                      
                      {/* Efecto de luz */}
                      <div className="ps5-cart-glow-effect"></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RESUMEN DEL CARRITO ESTILO PS5 */}
            <div className="ps5-cart-summary mt-5">
              
              {/* Barra decorativa superior */}
              <div className="ps5-summary-bar">
                <div className="ps5-bar-line"></div>
                <div className="ps5-bar-logo">PS5</div>
                <div className="ps5-bar-line"></div>
              </div>
              
              <div className="ps5-summary-content">
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="ps5-summary-details">
                      <h4 className="ps5-summary-title">RESUMEN DE COMPRA</h4>
                      <div className="ps5-summary-item">
                        <span>Subtotal ({carrito.length} productos)</span>
                        <span>${totalCarrito.toLocaleString()}</span>
                      </div>
                      <div className="ps5-summary-item">
                        <span>Envío</span>
                        <span className="ps5-free-shipping">GRATIS</span>
                      </div>
                      <div className="ps5-summary-item ps5-summary-total">
                        <span>TOTAL</span>
                        <span className="ps5-total-amount">${totalCarrito.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="ps5-checkout-section">
                      <div className="ps5-ps-plus-offer">
                        <span className="ps5-plus-badge">PS PLUS</span>
                        <span className="ps5-plus-text">10% de descuento adicional con PS Plus</span>
                      </div>
                      
                      <button className="ps5-checkout-btn">
                        <span className="ps5-btn-content">
                          FINALIZAR COMPRA
                          <span className="ps5-btn-arrow">→</span>
                        </span>
                        <span className="ps5-btn-glow"></span>
                      </button>
                      
                      <p className="ps5-secure-payment">
                        <span className="ps5-lock-icon">🔒</span>
                        Pago seguro con PlayStation Store
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Beneficios PS5 */}
              <div className="ps5-cart-benefits">
                <div className="ps5-benefit-item">
                  <span className="ps5-benefit-icon">🚚</span>
                  <span>Envío gratis en compras +$50</span>
                </div>
                <div className="ps5-benefit-item">
                  <span className="ps5-benefit-icon">⚡</span>
                  <span>Entrega en 24-48h</span>
                </div>
                <div className="ps5-benefit-item">
                  <span className="ps5-benefit-icon">🎮</span>
                  <span>Garantía PlayStation</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};