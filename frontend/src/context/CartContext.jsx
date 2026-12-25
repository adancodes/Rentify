import { createContext, useContext, useEffect, useRef, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "rentify_cart";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2800);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage("");
  };

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addToCart = (product, rentalDays = 1, quantity = 1) => {
    const safeDays = Math.max(1, Number(rentalDays) || 1);
    const safeQuantity = Math.max(1, Number(quantity) || 1);

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === product._id);

      if (existingItem) {
        return prevItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                rentalDays: safeDays,
                quantity: item.quantity + safeQuantity,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          _id: product._id,
          name: product.name,
          category: product.category,
          pricePerDay: product.pricePerDay,
          image: product.image,
          rentalDays: safeDays,
          quantity: safeQuantity,
        },
      ];
    });

    showToast(`Added ${product.name} to your cart`);
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== productId)
    );
  };

  const updateRentalDays = (productId, rentalDays) => {
    const safeDays = Math.max(1, Number(rentalDays) || 1);
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId ? { ...item, rentalDays: safeDays } : item
      )
    );
  };

  const updateQuantity = (productId, quantity) => {
    const safeQuantity = Math.max(1, Number(quantity) || 1);
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId ? { ...item, quantity: safeQuantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Total number of units in the cart
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Total Price = Sum of (Daily Price * Rental Days * Quantity)
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.pricePerDay * item.rentalDays * item.quantity,
    0
  );

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    toastMessage,
    dismissToast,
    addToCart,
    removeFromCart,
    updateRentalDays,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
