import React, { createContext, useContext, useEffect, useState } from "react";

export const myCart = createContext();

const CartContext = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      let data = localStorage.getItem("cart");
      return data && data !== "undefined" ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error parsing cart from localStorage:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  
  function addCart(product) {
    setCart((prev) => {
      let exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }

  
  function incrementQty(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, 20) }
          : item
      )
    );
  }

  
  function decrementQty(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  
  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));

  }

  
  function total_price() {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  return (
    <myCart.Provider
      value={{ cart, addCart, incrementQty, decrementQty, removeItem, total_price }}
    >
      {children}
    </myCart.Provider>
  );
};

export default CartContext;