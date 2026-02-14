import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function MyOrders() {
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!userInfo) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      const { data } = await axios.get(
        "http://localhost:5000/api/orders/my",
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );
      setOrders(data);
    };

    fetchOrders();
  }, [userInfo, navigate]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>You have no orders</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p><b>Order ID:</b> {order._id}</p>
            <p><b>Total:</b> ₹{order.totalPrice}</p>
            <p><b>Status:</b> {order.isPaid ? "Paid" : "Pending"}</p>

            <Link to={`/order/${order._id}`}>View Details</Link>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
