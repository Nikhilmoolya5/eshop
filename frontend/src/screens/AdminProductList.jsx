import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function AdminProductList() {
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate("/login");
      return;
    }

    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/products"
        );
        setProducts(data);
        setLoading(false);
      } catch (error) {
        alert("Failed to load products");
        setLoading(false);
      }
    };

    fetchProducts();
  }, [userInfo, navigate]);

  const deleteHandler = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setProducts(products.filter((p) => p._id !== id));
    } catch (error) {
      alert("Delete failed");
    }
  };

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

 return (
  <div style={{ padding: "20px" }}>
    <h1>Admin – Products</h1>

    <button
      style={{ marginBottom: "15px" }}
      onClick={() => navigate("/admin/product/create")}
    >
      + Create Product
    </button>

    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product._id}>
            <td>{product._id}</td>
            <td>{product.name}</td>
            <td>₹{product.price}</td>
            <td>{product.countInStock}</td>
            <td>
              <button
                onClick={() =>
                  navigate(`/admin/product/${product._id}/edit`)
                }
              >
                Edit
              </button>

              <button
                style={{ marginLeft: "10px", color: "red" }}
                onClick={() => deleteHandler(product._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default AdminProductList;
