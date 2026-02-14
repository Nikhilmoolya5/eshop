// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function PlaceOrder() {
//   const navigate = useNavigate();
//   const { userInfo } = useContext(AuthContext);
//   const {
//     cartItems,
//     shippingAddress,
//     paymentMethod,
//     clearCart,
//   } = useContext(CartContext);

//   if (!cartItems.length) {
//     return <h2>Your cart is empty</h2>;
//   }

//   const itemsPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
//   const shippingPrice = itemsPrice > 500 ? 0 : 50;
//   const totalPrice = Number(
//     (itemsPrice + taxPrice + shippingPrice).toFixed(2)
//   );

//   const placeOrderHandler = async () => {
//     try {
//       // 🔒 SAFETY CHECK
//       for (const item of cartItems) {
//         if (!item._id && !item.product) {
//           alert("Invalid cart item detected. Please clear cart.");
//           return;
//         }
//       }

//       const orderItems = cartItems.map((item) => ({
//         name: item.name,
//         qty: item.qty,
//         image: item.image,
//         price: item.price,
//         // ✅ ALWAYS send correct product id
//         product: item.product || item._id,
//       }));

//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders",
//         {
//           orderItems,
//           shippingAddress,
//           paymentMethod,
//           itemsPrice,
//           taxPrice,
//           shippingPrice,
//           totalPrice,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       clearCart();
//       navigate(`/order/${data._id}`);
//     } catch (error) {
//       console.error(error);
//       alert(
//         error.response?.data?.message ||
//           "Order creation failed. Check console."
//       );
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Place Order</h1>

//       <h3>Shipping</h3>
//       <p>
//         {shippingAddress.address}, {shippingAddress.city},{" "}
//         {shippingAddress.postalCode}, {shippingAddress.country}
//       </p>

//       <h3>Payment</h3>
//       <p>{paymentMethod}</p>

//       <h3>Items</h3>
//       {cartItems.map((item) => (
//         <div key={item._id || item.product}>
//           {item.name} — {item.qty} × ₹{item.price}
//         </div>
//       ))}

//       <hr />
//       <h3>Total: ₹{totalPrice}</h3>

//       <button onClick={placeOrderHandler}>Place Order</button>
//     </div>
//   );
// }

// export default PlaceOrder;

// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function PlaceOrder() {
//   const navigate = useNavigate();
//   const { userInfo } = useContext(AuthContext);
//   const {
//     cartItems,
//     shippingAddress,
//     paymentMethod,
//     clearCart,
//   } = useContext(CartContext);

//   // 🔒 HARD GUARDS
//   if (!cartItems.length) return <h2>Cart is empty</h2>;
//   if (!shippingAddress.address)
//     return <h2>Shipping address missing</h2>;
//   if (!paymentMethod)
//     return <h2>Payment method missing</h2>;

//   const itemsPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
//   const shippingPrice = itemsPrice > 500 ? 0 : 50;
//   const totalPrice = Number(
//     (itemsPrice + taxPrice + shippingPrice).toFixed(2)
//   );

//   const placeOrderHandler = async () => {
//     try {
//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders",
//         {
//           orderItems: cartItems.map((item) => ({
//             name: item.name,
//             qty: item.qty,
//             image: item.image,
//             price: item.price,
//             product: item._id,
//           })),
//           shippingAddress,
//           paymentMethod,
//           itemsPrice,
//           taxPrice,
//           shippingPrice,
//           totalPrice,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       clearCart();
//       navigate(`/order/${data._id}`);
//     } catch (error) {
//       alert(error.response?.data?.message || "Order failed");
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Place Order</h1>

//       <h3>Shipping</h3>
//       <p>
//         {shippingAddress.address}, {shippingAddress.city},{" "}
//         {shippingAddress.postalCode}, {shippingAddress.country}
//       </p>

//       <h3>Payment</h3>
//       <p>{paymentMethod}</p>

//       <button onClick={placeOrderHandler}>Place Order</button>
//     </div>
//   );
// }

// export default PlaceOrder;

// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function PlaceOrder() {
//   const navigate = useNavigate();
//   const { userInfo } = useContext(AuthContext);
//   const {
//     cartItems,
//     shippingAddress,
//     paymentMethod,
//     clearCart,
//   } = useContext(CartContext);

//   // 🔒 Guards
//   if (!cartItems.length) return <h2>Cart is empty</h2>;
//   if (!shippingAddress.address) return <h2>Shipping address missing</h2>;
//   if (!paymentMethod) return <h2>Payment method missing</h2>;

//   // ✅ Price Calculation
//   const itemsPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
//   const shippingPrice = itemsPrice > 500 ? 0 : 50;
//   const totalPrice = Number(
//     (itemsPrice + taxPrice + shippingPrice).toFixed(2)
//   );

//   // ⭐ Create Order Function
//   const createOrder = async (paid) => {
//     try {
//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders",
//         {
//           orderItems: cartItems.map((item) => ({
//             name: item.name,
//             qty: item.qty,
//             image: item.image,
//             price: item.price,
//             product: item._id,
//           })),
//           shippingAddress,
//           paymentMethod,
//           itemsPrice,
//           taxPrice,
//           shippingPrice,
//           totalPrice,
//           isPaid: paid,
//           paidAt: paid ? new Date() : null,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       clearCart();
//       navigate(`/order/${data._id}`);

//     } catch (error) {
//       alert(error.response?.data?.message || "Order failed");
//     }
//   };

//   // ⭐ Razorpay Popup
//   // const openRazorpay = () => {
//   //   const options = {
//   //     key: "rzp_test_123456789",
//   //     amount: totalPrice * 100,
//   //     currency: "INR",
//   //     name: "E-Shop",
//   //     description: "Demo Payment",

//   //     handler: function () {
//   //       createOrder(true);
//   //     },

//   //     prefill: {
//   //       name: userInfo.name,
//   //       email: userInfo.email,
//   //     },

//   //     theme: {
//   //       color: "#000000",
//   //     },
//   //   };

//   //   const rzp = new window.Razorpay(options);
//   //   rzp.open();
//   // };
//   const openRazorpay = () => {
//   const options = {
//     key: "rzp_test_SES86WfvGJf4NF", // keep your test key
//     amount: totalPrice * 100,
//     currency: "INR",
//     name: "E-Shop",
//     description: "Demo Payment",

//     handler: function (response) {
//       console.log("Payment Success", response);

//       // ✅ Mark order as paid
//       createOrder(true);
//     },

//     modal: {
//       ondismiss: function () {
//         alert("Payment cancelled");
//       },
//     },

//     prefill: {
//       name: userInfo.name,
//       email: userInfo.email,
//     },

//     theme: {
//       color: "#000000",
//     },
//   };

//   const rzp = new window.Razorpay(options);

//   // ⭐ FAILURE HANDLER
//   rzp.on("payment.failed", function (response) {
//     console.log("Payment Failed", response);
//     alert("Payment Failed. Try again.");
//   });

//   rzp.open();
// };


//   // ⭐ Main Button Handler
//   const placeOrderHandler = () => {
//     if (paymentMethod === "COD") {
//       createOrder(false);
//     } else {
//       openRazorpay();
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Place Order</h1>

//       <h3>Shipping</h3>
//       <p>
//         {shippingAddress.address}, {shippingAddress.city},{" "}
//         {shippingAddress.postalCode}, {shippingAddress.country}
//       </p>

//       <h3>Payment</h3>
//       <p>{paymentMethod}</p>

//       <h3>Total: ₹{totalPrice}</h3>

//       <button onClick={placeOrderHandler}>Place Order</button>
//     </div>
//   );
// }

// export default PlaceOrder;
// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function PlaceOrder() {
//   const navigate = useNavigate();
//   const { userInfo } = useContext(AuthContext);
//   const { cartItems, shippingAddress, paymentMethod, clearCart } =
//     useContext(CartContext);

//   if (!cartItems.length) return <h2>Cart is empty</h2>;
//   if (!shippingAddress.address) return <h2>Shipping missing</h2>;
//   if (!paymentMethod) return <h2>Payment missing</h2>;

//   const itemsPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
//   const shippingPrice = itemsPrice > 500 ? 0 : 50;
//   const totalPrice = Number(
//     (itemsPrice + taxPrice + shippingPrice).toFixed(2)
//   );

//   // ⭐ Create Mongo Order
//   const createOrder = async (paid) => {
//     const { data } = await axios.post(
//       "http://localhost:5000/api/orders",
//       {
//         orderItems: cartItems.map((item) => ({
//           name: item.name,
//           qty: item.qty,
//           image: item.image,
//           price: item.price,
//           product: item._id,
//         })),
//         shippingAddress,
//         paymentMethod,
//         itemsPrice,
//         taxPrice,
//         shippingPrice,
//         totalPrice,
//         isPaid: paid,
//         paidAt: paid ? new Date() : null,
//       },
//       {
//         headers: { Authorization: `Bearer ${userInfo.token}` },
//       }
//     );

//     clearCart();
//     navigate(`/order/${data._id}`);
//   };

//   // ⭐ Razorpay
//   const openRazorpay = async () => {
//     try {
//       // 👉 Create Razorpay Order from backend
//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders/razorpay",
//         { amount: totalPrice },
//         { headers: { Authorization: `Bearer ${userInfo.token}` } }
//       );

//       const options = {
//         key: "rzp_test_SES86WfvGJf4NF",
//         amount: data.amount,
//         currency: "INR",
//         order_id: data.id,

//         name: "E-Shop",
//         description: "Payment",

//         handler: async function () {
//           await createOrder(true);
//         },

//         modal: {
//           ondismiss: () => alert("Payment cancelled"),
//         },

//         prefill: {
//           name: userInfo.name,
//           email: userInfo.email,
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();

//     } catch (error) {
//       alert("Payment initialization failed");
//     }
//   };

//   const placeOrderHandler = () => {
//     if (paymentMethod === "COD") createOrder(false);
//     else openRazorpay();
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Place Order</h1>

//       <h3>Total: ₹{totalPrice}</h3>

//       <button onClick={placeOrderHandler}>Place Order</button>
//     </div>
//   );
// }

// export default PlaceOrder;
// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function PlaceOrder() {
//   const navigate = useNavigate();
//   const { userInfo } = useContext(AuthContext);
//   const { cartItems, shippingAddress, paymentMethod, clearCart } =
//     useContext(CartContext);

//   if (!cartItems.length) return <h2>Cart is empty</h2>;
//   if (!shippingAddress.address) return <h2>Shipping missing</h2>;
//   if (!paymentMethod) return <h2>Payment missing</h2>;

//   const itemsPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
//   const shippingPrice = itemsPrice > 500 ? 0 : 50;
//   const totalPrice = Number(
//     (itemsPrice + taxPrice + shippingPrice).toFixed(2)
//   );

//   // ⭐ Create Order (always unpaid initially)
//   const createOrder = async () => {
//     const { data } = await axios.post(
//       "http://localhost:5000/api/orders",
//       {
//         orderItems: cartItems.map((item) => ({
//           name: item.name,
//           qty: item.qty,
//           image: item.image,
//           price: item.price,
//           product: item._id,
//         })),
//         shippingAddress,
//         paymentMethod,
//         itemsPrice,
//         taxPrice,
//         shippingPrice,
//         totalPrice,
//       },
//       {
//         headers: { Authorization: `Bearer ${userInfo.token}` },
//       }
//     );

//     return data; // return created order
//   };

//   // ⭐ Razorpay Flow
//   const openRazorpay = async () => {
//     try {
//       // 1️⃣ Create Razorpay Order
//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders/razorpay",
//         { amount: totalPrice },
//         { headers: { Authorization: `Bearer ${userInfo.token}` } }
//       );

//       const options = {
//         key: "rzp_test_SES86WfvGJf4NF",
//         amount: data.amount,
//         currency: "INR",
//         order_id: data.id,

//         name: "E-Shop",
//         description: "Payment",

//         // ⭐ SUCCESS HANDLER
//         handler: async function () {
//           try {
//             // 2️⃣ Create Mongo Order
//             const order = await createOrder();

//             // 3️⃣ Mark Order Paid
//             await axios.put(
//               `http://localhost:5000/api/orders/${order._id}/pay`,
//               {},
//               {
//                 headers: { Authoriazation: `Bearer ${userInfo.token}` },
//               }
//             );

//             clearCart();
//             navigate(`/order/${order._id}`);

//           } catch (error) {
//             alert("Payment succeeded but order update failed");
//           }
//         },

//         modal: {
//           ondismiss: () => alert("Payment cancelled"),
//         },

//         prefill: {
//           name: userInfo.name,
//           email: userInfo.email,
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();

//     } catch (error) {
//       alert("Payment initialization failed");
//     }
//   };

//   const placeOrderHandler = async () => {
//     if (paymentMethod === "COD") {
//       const order = await createOrder();
//       clearCart();
//       navigate(`/order/${order._id}`);
//     } else {
//       openRazorpay();
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Place Order</h1>

//       <h3>Total: ₹{totalPrice}</h3>

//       <button onClick={placeOrderHandler}>Place Order</button>
//     </div>
//   );
// }

// export default PlaceOrder;
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function PlaceOrder() {
  const navigate = useNavigate();
  const { userInfo } = useContext(AuthContext);
  const { cartItems, shippingAddress, paymentMethod, clearCart } =
    useContext(CartContext);

  if (!cartItems.length) return <h2>Cart is empty</h2>;
  if (!shippingAddress.address) return <h2>Shipping missing</h2>;
  if (!paymentMethod) return <h2>Payment missing</h2>;

  const itemsPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
  const shippingPrice = itemsPrice > 500 ? 0 : 50;
  const totalPrice = Number(
    (itemsPrice + taxPrice + shippingPrice).toFixed(2)
  );

  // ⭐ Create Mongo Order (always unpaid)
  const createOrder = async () => {
    const { data } = await axios.post(
      "http://localhost:5000/api/orders",
      {
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      },
      {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      }
    );

    return data;
  };

  // ⭐ Razorpay Flow
  const openRazorpay = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/orders/razorpay",
        { amount: totalPrice },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );

      const options = {
        key: "rzp_test_SES86WfvGJf4NF",
        amount: data.amount,
        currency: "INR",
        order_id: data.id,
        name: "E-Shop",
        description: "Payment",

        // handler: async function () {
        //   try {
        //     // 1️⃣ Create order in Mongo
        //     const order = await createOrder();

        //     // 2️⃣ Mark order paid
        //     await axios.put(
        //       `http://localhost:5000/api/orders/${order._id}/pay`,
        //       {},
        //       {
        //         headers: {
        //           Authorization: `Bearer ${userInfo.token}`, // ✅ FIXED
        //         },
        //       }
        //     );

        //     clearCart();
        //     navigate(`/order/${order._id}`);

        //   } catch (err) {
        //     alert("Payment succeeded but order update failed");
        //     console.error(err);
        //   }
        // },

        handler: async function (response) {
  try {

    // 1️⃣ Create order in Mongo (unpaid)
    const order = await createOrder();

    // 2️⃣ Verify payment with backend
    await axios.post(
      "http://localhost:5000/api/orders/verify-payment",
      {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
        orderId: order._id,
      },
      {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      }
    );

    clearCart();
    navigate(`/order/${order._id}`);

  } catch (err) {
    alert("Payment verification failed");
    console.error(err);
  }
},


        modal: {
          ondismiss: () => alert("Payment cancelled"),
        },

        prefill: {
          name: userInfo.name,
          email: userInfo.email,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      alert("Payment initialization failed");
    }
  };

  const placeOrderHandler = async () => {
    if (paymentMethod === "COD") {
      const order = await createOrder();
      clearCart();
      navigate(`/order/${order._id}`);
    } else {
      openRazorpay();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Place Order</h1>
      <h3>Total: ₹{totalPrice}</h3>
      <button onClick={placeOrderHandler}>Place Order</button>
    </div>
  );
}

export default PlaceOrder;
