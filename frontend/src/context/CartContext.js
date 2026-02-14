// import { createContext, useState, useEffect, useContext } from "react";
// import { AuthContext } from "./AuthContext";

// export const CartContext = createContext();

// export function CartProvider({ children }) {
//   const { userInfo } = useContext(AuthContext);

//   const [cartItems, setCartItems] = useState([]);
//   const [shippingAddress, setShippingAddress] = useState(
//     JSON.parse(localStorage.getItem("shippingAddress")) || {}
//   );
//   const [paymentMethod, setPaymentMethod] = useState(
//     localStorage.getItem("paymentMethod") || "COD"
//   );

//   // LOAD CART
//   useEffect(() => {
//     if (userInfo) {
//       const guestCart = localStorage.getItem("cart_guest");
//       const userCartKey = `cart_${userInfo.email}`;
//       const userCart = localStorage.getItem(userCartKey);

//       let mergedCart = userCart ? JSON.parse(userCart) : [];

//       if (guestCart) {
//         const guestItems = JSON.parse(guestCart);

//         guestItems.forEach((item) => {
//           const exist = mergedCart.find((x) => x._id === item._id);
//           if (exist) exist.qty += item.qty;
//           else mergedCart.push(item);
//         });

//         localStorage.removeItem("cart_guest");
//       }

//       setCartItems(mergedCart);
//       localStorage.setItem(userCartKey, JSON.stringify(mergedCart));
//     } else {
//       const guestCart = localStorage.getItem("cart_guest");
//       setCartItems(guestCart ? JSON.parse(guestCart) : []);
//     }
//   }, [userInfo]);

//   // SAVE CART
//   useEffect(() => {
//     if (userInfo) {
//       localStorage.setItem(
//         `cart_${userInfo.email}`,
//         JSON.stringify(cartItems)
//       );
//     } else {
//       localStorage.setItem("cart_guest", JSON.stringify(cartItems));
//     }
//   }, [cartItems, userInfo]);

//   const addToCart = (product, qty = 1) => {
//     const existItem = cartItems.find((x) => x._id === product._id);

//     if (existItem) {
//       setCartItems(
//         cartItems.map((x) =>
//           x._id === product._id ? { ...x, qty: x.qty + qty } : x
//         )
//       );
//     } else {
//       setCartItems([...cartItems, { ...product, qty }]);
//     }
//   };

//   const removeFromCart = (id) => {
//     setCartItems(cartItems.filter((x) => x._id !== id));
//   };

//   const saveShippingAddress = (data) => {
//     setShippingAddress(data);
//     localStorage.setItem("shippingAddress", JSON.stringify(data));
//   };

//   const savePaymentMethod = (method) => {
//     setPaymentMethod(method);
//     localStorage.setItem("paymentMethod", method);
//   };

//   const clearCart = () => {
//     setCartItems([]);
//     localStorage.removeItem("cart_guest");
//     if (userInfo) {
//       localStorage.removeItem(`cart_${userInfo.email}`);
//     }
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         clearCart,
//         shippingAddress,
//         saveShippingAddress,
//         paymentMethod,
//         savePaymentMethod,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }
// import { createContext, useState, useEffect, useContext } from "react";
// import { AuthContext } from "./AuthContext";

// export const CartContext = createContext();

// export function CartProvider({ children }) {
//   const { userInfo } = useContext(AuthContext);

//   const [cartItems, setCartItems] = useState([]);
//   const [shippingAddress, setShippingAddress] = useState({});
//   const [paymentMethod, setPaymentMethod] = useState("");

//   // LOAD CART + CHECKOUT DATA
//   useEffect(() => {
//     const key = userInfo ? `cart_${userInfo.email}` : "cart_guest";
//     const storedCart = localStorage.getItem(key);
//     setCartItems(storedCart ? JSON.parse(storedCart) : []);

//     const storedAddress = localStorage.getItem("shippingAddress");
//     const storedPayment = localStorage.getItem("paymentMethod");

//     setShippingAddress(storedAddress ? JSON.parse(storedAddress) : {});
//     setPaymentMethod(storedPayment || "");
//   }, [userInfo]);

//   // SAVE CART
//   useEffect(() => {
//     const key = userInfo ? `cart_${userInfo.email}` : "cart_guest";
//     localStorage.setItem(key, JSON.stringify(cartItems));
//   }, [cartItems, userInfo]);

//   // SAVE SHIPPING
//   useEffect(() => {
//     localStorage.setItem(
//       "shippingAddress",
//       JSON.stringify(shippingAddress)
//     );
//   }, [shippingAddress]);

//   // SAVE PAYMENT
//   useEffect(() => {
//     if (paymentMethod) {
//       localStorage.setItem("paymentMethod", paymentMethod);
//     }
//   }, [paymentMethod]);

//   const addToCart = (product, qty = 1) => {
//     if (!product._id) return;

//     const exist = cartItems.find((x) => x._id === product._id);

//     if (exist) {
//       setCartItems(
//         cartItems.map((x) =>
//           x._id === product._id ? { ...x, qty: x.qty + qty } : x
//         )
//       );
//     } else {
//       setCartItems([...cartItems, { ...product, qty }]);
//     }
//   };

//   const clearCart = () => {
//     setCartItems([]);
//     localStorage.removeItem("cart_guest");
//     localStorage.removeItem("shippingAddress");
//     localStorage.removeItem("paymentMethod");

//     if (userInfo) {
//       localStorage.removeItem(`cart_${userInfo.email}`);
//     }
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         clearCart,
//         shippingAddress,
//         setShippingAddress,
//         paymentMethod,
//         setPaymentMethod,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }
import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { userInfo } = useContext(AuthContext);

  const [cartItems, setCartItems] = useState([]);
  const [shippingAddress, setShippingAddress] = useState(
    JSON.parse(localStorage.getItem("shippingAddress")) || {}
  );
  const [paymentMethod, setPaymentMethod] = useState(
    localStorage.getItem("paymentMethod") || "COD"
  );

  // 🔥 LOAD CART + MERGE GUEST CART WHEN USER LOGS IN
  useEffect(() => {
    if (userInfo) {
      const guestCart = localStorage.getItem("cart_guest");
      const userCartKey = `cart_${userInfo.email}`;
      const userCart = localStorage.getItem(userCartKey);

      let mergedCart = userCart ? JSON.parse(userCart) : [];

      // Merge guest cart into user cart
      if (guestCart) {
        const guestItems = JSON.parse(guestCart);

        guestItems.forEach((item) => {
          const exist = mergedCart.find((x) => x._id === item._id);

          if (exist) {
            exist.qty += item.qty;
          } else {
            mergedCart.push(item);
          }
        });

        localStorage.removeItem("cart_guest");
      }

      setCartItems(mergedCart);
      localStorage.setItem(userCartKey, JSON.stringify(mergedCart));
    } else {
      // Load guest cart
      const guestCart = localStorage.getItem("cart_guest");
      setCartItems(guestCart ? JSON.parse(guestCart) : []);
    }
  }, [userInfo]);

  // 🔥 SAVE CART WHENEVER IT CHANGES
  useEffect(() => {
    if (userInfo) {
      localStorage.setItem(
        `cart_${userInfo.email}`,
        JSON.stringify(cartItems)
      );
    } else {
      localStorage.setItem("cart_guest", JSON.stringify(cartItems));
    }
  }, [cartItems, userInfo]);

  // ✅ ADD TO CART
  const addToCart = (product, qty = 1) => {
    if (!product?._id) return;

    setCartItems((prevItems) => {
      const exist = prevItems.find((x) => x._id === product._id);

      if (exist) {
        return prevItems.map((x) =>
          x._id === product._id
            ? { ...x, qty: x.qty + qty }
            : x
        );
      }

      return [...prevItems, { ...product, qty }];
    });
  };

  // ✅ REMOVE FROM CART
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((x) => x._id !== id));
  };

  // ✅ SAVE SHIPPING
  const saveShippingAddress = (data) => {
    setShippingAddress(data);
    localStorage.setItem("shippingAddress", JSON.stringify(data));
  };

  // ✅ SAVE PAYMENT
  const savePaymentMethod = (method) => {
    setPaymentMethod(method);
    localStorage.setItem("paymentMethod", method);
  };

  // ✅ CLEAR CART AFTER ORDER
  const clearCart = () => {
    setCartItems([]);

    if (userInfo) {
      localStorage.removeItem(`cart_${userInfo.email}`);
    } else {
      localStorage.removeItem("cart_guest");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        shippingAddress,
        saveShippingAddress,
        paymentMethod,
        savePaymentMethod,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


