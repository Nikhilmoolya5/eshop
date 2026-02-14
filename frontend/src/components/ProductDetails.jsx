import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Image */}
        <div className="bg-white p-6 rounded-xl shadow">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-contain"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-xl text-gray-700">₹{product.price}</p>

          <p className="text-gray-600">{product.description}</p>

          <p className="font-semibold">
            Stock:{" "}
            <span
              className={
                product.countInStock > 0
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {product.countInStock}
            </span>
          </p>

          <button
            onClick={() => {
              addToCart(product, 1);
              navigate("/cart");
            }}
            disabled={product.countInStock === 0}
            className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 disabled:opacity-50 w-fit"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
