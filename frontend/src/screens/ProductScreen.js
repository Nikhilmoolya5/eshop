import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";

function ProductScreen() {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ THIS WAS MISSING
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError("Product not found");
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <img src={product.image} alt={product.name} width="200" />
      <h1>{product.name}</h1>
      <h2>₹{product.price}</h2>
      <p>{product.description}</p>
      <p><b>Stock:</b> {product.countInStock}</p>

     <button
     onClick={() => {
    addToCart(product, 1);
    navigate("/cart");
        }}
    >
    Add to Cart
    </button>
    </div>
  );
}

export default ProductScreen;
