import { createContext, useContext, useEffect, useState, useCallback } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  /* ================= USER KEY ================= */

  const getUserKey = () => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return "cart_guest";

      const user = JSON.parse(raw);

      if (user?._id) return `cart_${user._id}`;
      if (user?.id) return `cart_${user.id}`;

      return "cart_guest";
    } catch {
      return "cart_guest";
    }
  };

  /* ================= INIT LOAD ================= */

  const [cartItems, setCartItems] = useState(() => {
    const key = getUserKey();
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  });

  /* ================= LOAD CART ================= */

  const loadCart = useCallback(() => {
    const key = getUserKey();
    const stored = localStorage.getItem(key);
    setCartItems(stored ? JSON.parse(stored) : []);
  }, []);

  /* ================= USER CHANGE LISTENER ================= */

  useEffect(() => {
    window.addEventListener("userChanged", loadCart);
    return () => window.removeEventListener("userChanged", loadCart);
  }, [loadCart]);

  /* ================= SAVE ================= */

  useEffect(() => {
    const key = getUserKey();
    localStorage.setItem(key, JSON.stringify(cartItems));
  }, [cartItems]);

  /* ================= ADD ================= */

  const addToCart = (product) => {
    const pid = product._id || product.id;

    setCartItems(prev => {
      const exist = prev.find(p =>
        (p._id || p.id) === pid &&
        p.size === product.size &&
        p.color === product.color
      );

      if (exist) {
        return prev.map(p =>
          p === exist
            ? { ...p, qty: p.qty + (product.qty || 1) }
            : p
        );
      }

      return [
        ...prev,
        {
          ...product,
          _id: pid,
          qty: product.qty || 1,
          cartId: Date.now() + Math.random()
        }
      ];
    });
  };

  /* ================= REMOVE ================= */

  const removeFromCart = (cartId) => {
    setCartItems(prev => prev.filter(i => i.cartId !== cartId));
  };

  /* ================= CLEAR ================= */

  const clearCart = () => setCartItems([]);

  /* ================= TOTAL ================= */

  const totalPrice = cartItems.reduce(
    (sum, i) => sum + (i.salePrice || i.price) * i.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
