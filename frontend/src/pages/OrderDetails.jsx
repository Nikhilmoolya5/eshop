// import { useEffect, useState, useContext } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";

// function OrderDetails() {
//   const { id } = useParams();
//   const { userInfo } = useContext(AuthContext);

//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchOrder = async () => {
//     try {
//       const { data } = await axios.get(
//         `http://localhost:5000/api/orders/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       setOrder(data);
//       setLoading(false);
//     } catch (err) {
//       setError("Failed to load order");
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrder();
//   }, [id]);

//   // 🟢 ADMIN: MARK PAID
//   const markPaidHandler = async () => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/orders/${id}/pay`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       fetchOrder(); // refresh data
//     } catch (err) {
//       alert("Failed to mark as paid");
//     }
//   };

//   // 🚚 ADMIN: MARK DELIVERED
//   const markDeliveredHandler = async () => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/orders/${id}/deliver`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${userInfo.token}`,
//           },
//         }
//       );

//       fetchOrder();
//     } catch (err) {
//       alert("Failed to mark as delivered");
//     }
//   };

//   if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;
//   if (error) return <h2 style={{ padding: "20px", color: "red" }}>{error}</h2>;
//   if (!order) return <h2>Order not found</h2>;

//   const shipping = order.shippingAddress;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Order Details</h1>

//       <p><strong>ID:</strong> {order._id}</p>

//       <hr />

//       <h3>User</h3>
//       <p>{order.user?.name} ({order.user?.email})</p>

//       <hr />

//       <h3>Shipping</h3>
//       {shipping ? (
//         <p>
//           {shipping.address}, {shipping.city},{" "}
//           {shipping.postalCode}, {shipping.country}
//         </p>
//       ) : (
//         <p style={{ color: "orange" }}>No shipping address</p>
//       )}

//       <hr />

//       <h3>Status</h3>
//       <p>
//         Payment:{" "}
//         {order.isPaid ? (
//           <span style={{ color: "green" }}>Paid</span>
//         ) : (
//           <span style={{ color: "red" }}>Not Paid</span>
//         )}
//       </p>

//       <p>
//         Delivery:{" "}
//         {order.isDelivered ? (
//           <span style={{ color: "green" }}>Delivered</span>
//         ) : (
//           <span style={{ color: "red" }}>Not Delivered</span>
//         )}
//       </p>

//       <hr />

//       <h3>Items</h3>
//       {order.orderItems.map((item) => (
//         <div key={item.product}>
//           {item.name} — {item.qty} × ₹{item.price}
//         </div>
//       ))}

//       <hr />

//       <h3>Total: ₹{order.totalPrice}</h3>

//       {/* 🔐 ADMIN ACTIONS */}
//       {userInfo?.isAdmin && (
//         <>
//           <hr />
//           <h3>Admin Actions</h3>

//           {!order.isPaid && (
//             <button onClick={markPaidHandler}>
//               Mark as Paid
//             </button>
//           )}

//           <br /><br />

//           {order.isPaid && !order.isDelivered && (
//             <button onClick={markDeliveredHandler}>
//               Mark as Delivered
//             </button>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default OrderDetails;

import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function OrderDetails() {
  const { id } = useParams();
  const { userInfo } = useContext(AuthContext);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setOrder(data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load order");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  // 🟢 ADMIN: MARK PAID
  const markPaidHandler = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${id}/pay`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchOrder();
    } catch (err) {
      alert("Failed to mark as paid");
    }
  };

  // 🚚 ADMIN: MARK DELIVERED
  const markDeliveredHandler = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${id}/deliver`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchOrder();
    } catch (err) {
      alert("Failed to mark as delivered");
    }
  };

  // ❌ USER: CANCEL ORDER
  const cancelOrderHandler = async () => {
    if (!window.confirm("Cancel this order?")) return;

    try {
      await axios.put(
        `http://localhost:5000/api/orders/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchOrder();
    } catch (err) {
      alert("Cancel failed");
    }
  };

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;
  if (error) return <h2 style={{ padding: "20px", color: "red" }}>{error}</h2>;
  if (!order) return <h2>Order not found</h2>;

  const shipping = order.shippingAddress;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Order Details</h1>

      <p><strong>ID:</strong> {order._id}</p>

      <hr />

      <h3>User</h3>
      <p>{order.user?.name} ({order.user?.email})</p>

      <hr />

      <h3>Shipping</h3>
      {shipping ? (
        <p>
          {shipping.address}, {shipping.city},{" "}
          {shipping.postalCode}, {shipping.country}
        </p>
      ) : (
        <p style={{ color: "orange" }}>No shipping address</p>
      )}

      <hr />

      <h3>Status</h3>

      <p>
        Payment:{" "}
        {order.isPaid ? (
          <span style={{ color: "green" }}>Paid</span>
        ) : (
          <span style={{ color: "red" }}>Not Paid</span>
        )}
      </p>

      <p>
        Delivery:{" "}
        {order.isDelivered ? (
          <span style={{ color: "green" }}>Delivered</span>
        ) : (
          <span style={{ color: "red" }}>Not Delivered</span>
        )}
      </p>

      {/* ⭐ CANCEL STATUS */}
      <p>
        Cancel Status:{" "}
        {order.isCancelled ? (
          <span style={{ color: "orange" }}>Cancelled</span>
        ) : (
          "Active"
        )}
      </p>

      <hr />

      <h3>Items</h3>
      {order.orderItems.map((item) => (
        <div key={item.product}>
          {item.name} — {item.qty} × ₹{item.price}
        </div>
      ))}

      <hr />

      <h3>Total: ₹{order.totalPrice}</h3>

      {/* ❌ USER CANCEL BUTTON */}
      {!userInfo?.isAdmin &&
        !order.isDelivered &&
        !order.isCancelled && (
          <>
            <hr />
            <button onClick={cancelOrderHandler}>
              Cancel Order
            </button>
          </>
        )}

      {/* 🔐 ADMIN ACTIONS */}
      {userInfo?.isAdmin && (
        <>
          <hr />
          <h3>Admin Actions</h3>

          {!order.isPaid && (
            <button onClick={markPaidHandler}>
              Mark as Paid
            </button>
          )}

          <br /><br />

          {order.isPaid && !order.isDelivered && (
            <button onClick={markDeliveredHandler}>
              Mark as Delivered
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default OrderDetails;
