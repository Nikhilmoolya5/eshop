import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return <h2 style={{ padding: "20px" }}>Your cart is empty</h2>;
  }

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const checkoutHandler = () => {
    if (userInfo) {
      navigate("/checkout");
    } else {
      navigate("/login?redirect=/checkout");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
            marginBottom: "20px",
            borderBottom: "1px solid #ccc",
            paddingBottom: "10px",
          }}
        >
          <img src={item.image} alt={item.name} width="100" />

          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <p>Qty: {item.qty}</p>
            <p>
              <b>Total:</b> ₹{item.price * item.qty}
            </p>
          </div>
        </div>
      ))}

      {/* 🔥 Checkout Button */}
      <div style={{ marginTop: "30px" }}>
        <h3>Grand Total: ₹{totalPrice}</h3>

        <button
          onClick={checkoutHandler}
          style={{
            marginTop: "10px",
            padding: "12px 24px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
