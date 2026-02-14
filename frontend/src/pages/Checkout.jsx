// import { useState, useContext, useEffect } from "react";
// import { CartContext } from "../context/CartContext";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// function Checkout() {
//   const {
//     cartItems,
//     setShippingAddress,
//     setPaymentMethod,
//   } = useContext(CartContext);

//   const { userInfo } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!userInfo) {
//       navigate("/login?redirect=/checkout");
//     }
//   }, [userInfo, navigate]);

//   if (!userInfo) return null;

//   const [address, setAddress] = useState("");
//   const [city, setCity] = useState("");
//   const [postalCode, setPostalCode] = useState("");
//   const [country, setCountry] = useState("");

//   const submitHandler = (e) => {
//     e.preventDefault();

//     if (cartItems.length === 0) {
//       alert("Cart is empty");
//       return;
//     }

//     // ✅ Save into context (VERY IMPORTANT)
//     setShippingAddress({
//       address,
//       city,
//       postalCode,
//       country,
//     });

//     setPaymentMethod("Cash On Delivery");

//     // ✅ Move to place order page
//     navigate("/placeorder");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Checkout</h2>

//       <form onSubmit={submitHandler}>
//         <input
//           placeholder="Address"
//           required
//           onChange={(e) => setAddress(e.target.value)}
//         />
//         <br /><br />

//         <input
//           placeholder="City"
//           required
//           onChange={(e) => setCity(e.target.value)}
//         />
//         <br /><br />

//         <input
//           placeholder="Postal Code"
//           required
//           onChange={(e) => setPostalCode(e.target.value)}
//         />
//         <br /><br />

//         <input
//           placeholder="Country"
//           required
//           onChange={(e) => setCountry(e.target.value)}
//         />
//         <br /><br />

//         <button type="submit">Continue</button>
//       </form>
//     </div>
//   );
// }

// export default Checkout;
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const {
    cartItems,
    shippingAddress,
    saveShippingAddress,
    savePaymentMethod,
  } = useContext(CartContext);

  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  // ✅ Redirect if not logged in
  useEffect(() => {
    if (!userInfo) {
      navigate("/login?redirect=/checkout");
    }
  }, [userInfo, navigate]);

  if (!userInfo) return null;

  // ✅ Pre-fill existing shipping data
  const [address, setAddress] = useState(shippingAddress.address || "");
  const [city, setCity] = useState(shippingAddress.city || "");
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || "");
  const [country, setCountry] = useState(shippingAddress.country || "");

  const submitHandler = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    // ✅ Save shipping
    saveShippingAddress({
      address,
      city,
      postalCode,
      country,
    });

    // ✅ Save payment
    savePaymentMethod("Cash On Delivery");

    // navigate("/placeorder");
    navigate("/payment");

  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      <form onSubmit={submitHandler}>
        <input
          placeholder="Address"
          value={address}
          required
          onChange={(e) => setAddress(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="City"
          value={city}
          required
          onChange={(e) => setCity(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Postal Code"
          value={postalCode}
          required
          onChange={(e) => setPostalCode(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Country"
          value={country}
          required
          onChange={(e) => setCountry(e.target.value)}
        />
        <br /><br />

        <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default Checkout;
