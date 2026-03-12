import React, { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export const Favorites = () => {
  const { favoritos, quitarFavorito, agregarCarrito } = useContext(ShopContext);

  return (
    <section className="ps5-favorites-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="ps5-title">
            <span className="ps5-logo">◼</span> TU COLECCIÓN <span className="ps5-gradient">PLAYSTATION</span>
          </h2>
          <div className="ps5-subtitle">
            <FavoriteIcon className="me-2" sx={{ color: '#2d64e6' }} />
            Productos guardados
          </div>
        </div>

        {favoritos.length === 0 ? (
          <div className="ps5-empty-state text-center">
            <div className="ps5-empty-icon">
              <FavoriteIcon sx={{ fontSize: 60, color: '#2d64e6' }} />
            </div>
            <h3 className="mt-4">No hay favoritos aún</h3>
            <p className="ps5-text-muted">
              Explora el catálogo de PlayStation y guarda tus juegos, consolas y accesorios favoritos.
            </p>
            <button className="btn btn-ps5-outline mt-3">
              Explorar catálogo
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {favoritos.map((producto) => (
              <div key={producto.id} className="col-md-6 col-lg-3">
                <div className="ps5-product-card">
                  <div className="ps5-badge">
                    {producto.categoria || "PS5"}
                  </div>

                  <div className="ps5-image-container">
                    <img
                      src={producto.imagen.startsWith('http') 
                        ? producto.imagen
                        : `/images/ps5/${producto.imagen || 'placeholder.jpg'}`
                      }
                      className="ps5-product-image"
                      alt={producto.nombre}
                      onError={(e) => {
                        e.target.src = '/images/ps5/placeholder.jpg';
                      }}
                    />
                  </div>

                  <div className="ps5-card-content">
                    <h3 className="ps5-product-title">{producto.nombre}</h3>
                    
                    <p className="ps5-product-desc">
                      {producto.descripcion}
                    </p>

                    <div className="ps5-price-container">
                      <span className="ps5-price-label">Precio PS Store</span>
                      <span className="ps5-price">${producto.precio.toLocaleString()}</span>
                    </div>

                    <div className="ps5-card-actions">
                      <button
                        className="btn btn-ps5-primary"
                        onClick={() => agregarCarrito(producto)}
                      >
                        <ShoppingCartIcon fontSize="small" className="me-2" />
                        Comprar
                      </button>

                      <button
                        className="btn btn-ps5-favorite active"
                        onClick={() => quitarFavorito(producto.id)}
                      >
                        <FavoriteIcon />
                      </button>
                    </div>
                  </div>

                  <div className="ps5-glow-effect"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};