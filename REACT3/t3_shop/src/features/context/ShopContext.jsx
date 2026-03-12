import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {

  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  // agregar
  const agregarFavorito = (producto) => {
    setFavoritos((prev) => [...prev, producto]);
  };

  const agregarCarrito = (producto) => {
    setCarrito((prev) => [...prev, producto]);
  };

  // eliminar favorito
  const quitarFavorito = (id) => {
    setFavoritos((prev) => prev.filter(p => p.id !== id));
  };

  // eliminar carrito
  const quitarCarrito = (id) => {
    setCarrito((prev) => prev.filter(p => p.id !== id));
  };

  // total carrito
  const totalCarrito = carrito.reduce(
    (total, producto) => total + producto.precio,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        favoritos,
        carrito,
        agregarFavorito,
        agregarCarrito,
        quitarFavorito,
        quitarCarrito,
        totalCarrito
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};