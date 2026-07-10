"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext<any>(null);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartItems, setCartItems] = useState<any[]>([]);

  const addToCart = (product: any) => {
    const existingItem = cartItems.find(
      (item) => item.id === product.id && item.size===product.size
    );

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id && item.size===product.size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } 
    else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQuantity = (id: number,size:string) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.size===size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number,size: string) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id && item.size===size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const removeFromCart = (
  id: number,
  size: string
) => {
  setCartItems(
    cartItems.filter(
      (item) =>
        !(item.id === id && item.size === size)
    )
  );
};
  const clearCart=()=>{
    setCartItems([]);
  }
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);