import React, { useState } from "react";
import { useFormValidation } from "../../layout/hooks/useFormValidation";

export const Myaccount = () => {
  const [modoRegistro, setModoRegistro] = useState(false);

  const validate = (values) => {
    let errors = {};

    if (!values.email) {
      errors.email = "El correo es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = "Correo inválido";
    }

    if (!values.password) {
      errors.password = "La contraseña es obligatoria";
    } else if (values.password.length < 6) {
      errors.password = "Debe tener mínimo 6 caracteres";
    }

    if (modoRegistro && !values.name) {
      errors.name = "El nombre es obligatorio";
    }

    return errors;
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit
  } = useFormValidation(
    {
      name: "",
      email: "",
      password: ""
    },
    validate
  );

  const enviarFormulario = () => {
    if (modoRegistro) {
      alert("Usuario registrado correctamente");
    } else {
      alert("Inicio de sesión correcto");
    }
  };

  return (
    <section className="ps5-account-section py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            
            {/* Tarjeta de PlayStation Network */}
            <div className="ps5-account-card">
              
              {/* Cabecera con logo PSN */}
              <div className="ps5-account-header text-center">
                <div className="ps5-account-logo">
                  <span className="ps5-logo-symbol">◼</span>
                  <span className="ps5-logo-text">PLAYSTATION NETWORK</span>
                </div>
                <h3 className="ps5-account-title">
                  {modoRegistro ? "CREAR CUENTA" : "INICIAR SESIÓN"}
                </h3>
                <p className="ps5-account-subtitle">
                  {modoRegistro 
                    ? "Únete a la comunidad PlayStation" 
                    : "Accede a tu cuenta PSN"}
                </p>
              </div>

              <div className="ps5-account-body">
                <form onSubmit={(e) => handleSubmit(e, enviarFormulario)}>
                  
                  {/* Campo Nombre (solo registro) */}
                  {modoRegistro && (
                    <div className="ps5-form-group">
                      <label className="ps5-form-label">
                        <span className="ps5-label-icon">👤</span>
                        Nombre de usuario
                      </label>
                      <div className="ps5-input-wrapper">
                        <input
                          type="text"
                          name="name"
                          className="ps5-form-input"
                          placeholder="Tu nombre en PSN"
                          value={values.name}
                          onChange={handleChange}
                        />
                      </div>
                      {errors.name && (
                        <div className="ps5-error-message">
                          <span className="ps5-error-icon">⚠️</span>
                          {errors.name}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Campo Email */}
                  <div className="ps5-form-group">
                    <label className="ps5-form-label">
                      <span className="ps5-label-icon">📧</span>
                      Correo electrónico
                    </label>
                    <div className="ps5-input-wrapper">
                      <input
                        type="email"
                        name="email"
                        className="ps5-form-input"
                        placeholder="tu@email.com"
                        value={values.email}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.email && (
                      <div className="ps5-error-message">
                        <span className="ps5-error-icon">⚠️</span>
                        {errors.email}
                      </div>
                    )}
                  </div>

                  {/* Campo Contraseña */}
                  <div className="ps5-form-group">
                    <label className="ps5-form-label">
                      <span className="ps5-label-icon">🔒</span>
                      Contraseña
                    </label>
                    <div className="ps5-input-wrapper">
                      <input
                        type="password"
                        name="password"
                        className="ps5-form-input"
                        placeholder="••••••••"
                        value={values.password}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.password && (
                      <div className="ps5-error-message">
                        <span className="ps5-error-icon">⚠️</span>
                        {errors.password}
                      </div>
                    )}
                  </div>

                  {/* Opciones adicionales (solo login) */}
                  {!modoRegistro && (
                    <div className="ps5-account-options">
                      <label className="ps5-checkbox">
                        <input type="checkbox" className="ps5-checkbox-input" />
                        <span className="ps5-checkbox-custom"></span>
                        <span className="ps5-checkbox-label">Mantener sesión iniciada</span>
                      </label>
                      <a href="#" className="ps5-forgot-password">
                        ¿Olvidaste tu contraseña?
                      </a>
                    </div>
                  )}

                  {/* Botón principal */}
                  <button className="ps5-account-btn">
                    <span className="ps5-btn-content">
                      {modoRegistro ? "REGISTRARSE EN PSN" : "INICIAR SESIÓN"}
                    </span>
                    <span className="ps5-btn-glow"></span>
                  </button>

                  {/* Botón para cambiar entre login/registro */}
                  <div className="ps5-account-switch">
                    <button
                      type="button"
                      className="ps5-switch-btn"
                      onClick={() => setModoRegistro(!modoRegistro)}
                    >
                      {modoRegistro
                        ? "¿Ya tienes cuenta PSN? Inicia sesión"
                        : "¿No tienes cuenta PSN? Regístrate ahora"}
                    </button>
                  </div>

                </form>
              </div>

              {/* Footer con beneficios de PSN */}
              <div className="ps5-account-footer">
                <p>Únete a PlayStation Network y obtén:</p>
                <div className="ps5-benefits">
                  <span className="ps5-benefit">🎮 Juegos mensuales</span>
                  <span className="ps5-benefit">🔥 Descuentos exclusivos</span>
                  <span className="ps5-benefit">🌐 Multiplayer online</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};