// import { useState, useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// function PaymentScreen() {
//   const { paymentMethod, savePaymentMethod } = useContext(CartContext);
//   const navigate = useNavigate();

//   const [method, setMethod] = useState(paymentMethod || "COD");

//   const submitHandler = (e) => {
//     e.preventDefault();

//     savePaymentMethod(method);
//     navigate("/placeorder");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Select Payment Method</h2>

//       <form onSubmit={submitHandler}>
//         <label>
//           <input
//             type="radio"
//             value="COD"
//             checked={method === "COD"}
//             onChange={(e) => setMethod(e.target.value)}
//           />
//           Cash On Delivery
//         </label>

//         <br /><br />

//         <label>
//           <input
//             type="radio"
//             value="Online"
//             checked={method === "Online"}
//             onChange={(e) => setMethod(e.target.value)}
//           />
//           Online Payment (Demo)
//         </label>

//         <br /><br />

//         <button type="submit">Continue</button>
//       </form>
//     </div>
//   );
// }

// export default PaymentScreen;
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function PaymentScreen() {
  const { paymentMethod, savePaymentMethod } = useContext(CartContext);
  const navigate = useNavigate();

  const [method, setMethod] = useState(paymentMethod || "COD");

  const submitHandler = (e) => {
    e.preventDefault();
    savePaymentMethod(method);
    navigate("/placeorder");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Select Payment Method</h2>

      <form onSubmit={submitHandler}>
        <div>
          <input
            type="radio"
            value="COD"
            checked={method === "COD"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Cash On Delivery
        </div>

        <div>
          <input
            type="radio"
            value="Razorpay"
            checked={method === "Razorpay"}
            onChange={(e) => setMethod(e.target.value)}
          />
          Online Payment (Demo)
        </div>

        <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default PaymentScreen;
