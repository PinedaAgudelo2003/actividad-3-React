import React from 'react';
import FavoriteIcon from "@mui/icons-material/Favorite";

export const Footer = () => {
  const añoActual = new Date().getFullYear();

  return (
    <footer className="ps5-footer">
      {/* Ola decorativa superior */}
      <div className="ps5-footer-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0L60 10C120 20 240 40 360 48C480 56 600 52 720 44C840 36 960 24 1080 20C1200 16 1320 20 1380 22L1440 24V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" 
            fill="currentColor" 
            className="ps5-footer-wave-fill"
          />
        </svg>
      </div>

      {/* Contenido principal del footer */}
      <div className="ps5-footer-content">
        <div className="container">
          <div className="row">
            
            {/* Columna 1 - Logo PlayStation */}
            <div className="col-md-4 mb-4 mb-md-0">
              <div className="ps5-footer-logo">
                <span className="ps5-logo-symbol">◼</span>
                <span className="ps5-logo-text">PLAYSTATION</span>
              </div>
              <p className="ps5-footer-description">
                Vive la experiencia de la nueva generación con PlayStation 5. 
                Juegos exclusivos, gráficos 4K y la comunidad gamer más grande.
              </p>
              <div className="ps5-footer-social">
                <a href="#" className="ps5-social-link" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="ps5-social-link" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.104c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.447-4.887 13.94 13.94 0 001.553-5.879c0-.21-.005-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="ps5-social-link" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
                <a href="#" className="ps5-social-link" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Columna 2 - Enlaces rápidos */}
            <div className="col-md-2 mb-4 mb-md-0">
              <h5 className="ps5-footer-title">EXPLORAR</h5>
              <ul className="ps5-footer-links">
                <li><a href="/">Inicio</a></li>
                <li><a href="/articles">Juegos</a></li>
                <li><a href="/offers">Ofertas</a></li>
                <li><a href="/favorites">Favoritos</a></li>
              </ul>
            </div>

            {/* Columna 3 - Soporte */}
            <div className="col-md-2 mb-4 mb-md-0">
              <h5 className="ps5-footer-title">SOPORTE</h5>
              <ul className="ps5-footer-links">
                <li><a href="#">Ayuda</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Garantía</a></li>
                <li><a href="#">Contacto</a></li>
              </ul>
            </div>

            {/* Columna 4 - PS Plus */}
            <div className="col-md-4">
              <h5 className="ps5-footer-title">PLAYSTATION PLUS</h5>
              <div className="ps5-footer-psplus">
                <p className="ps5-psplus-text">
                  Únete a PS Plus y obtén juegos mensuales, descuentos exclusivos y multiplayer online.
                </p>
                <button className="ps5-psplus-btn">
                  SUSCRIBIRSE
                  <span className="ps5-btn-arrow">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Barra divisoria */}
          <div className="ps5-footer-divider"></div>

          {/* Copyright y créditos */}
          <div className="ps5-footer-bottom">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="ps5-copyright">
                  <span>© {añoActual} Sony Interactive Entertainment LLC</span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="ps5-credits">
                  Desarrollado con <FavoriteIcon sx={{ fontSize: 16, color: '#ff4d4d', mx: 0.5 }} /> por 
                  <span className="ps5-developer"> Yonier Viveros</span>
                  <span className="ps5-version">v2.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;