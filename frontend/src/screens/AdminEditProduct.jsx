import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    image: "",
    brand: "",
    category: "",
    description: "",
    price: "",
    countInStock: "",
  });

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate("/login");
      return;
    }

    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );

        setForm({
          name: data.name,
          image: data.image,
          brand: data.brand,
          category: data.category,
          description: data.description,
          price: data.price,
          countInStock: data.countInStock,
        });

        setLoading(false);
      } catch (error) {
        alert("Failed to load product");
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, userInfo, navigate]);

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        {
          ...form,
          price: Number(form.price),
          countInStock: Number(form.countInStock),
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert("✅ Product updated successfully");
      navigate("/admin/products");
    } catch (error) {
      alert("❌ Update failed");
    }
  };

  if (loading) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Product</h1>

      <form onSubmit={submitHandler}>
        <input
          name="name"
          value={form.name}
          onChange={changeHandler}
          placeholder="Name"
          required
        />
        <br /><br />

        <input
          name="image"
          value={form.image}
          onChange={changeHandler}
          placeholder="Image URL"
          required
        />
        <br /><br />

        <input
          name="brand"
          value={form.brand}
          onChange={changeHandler}
          placeholder="Brand"
          required
        />
        <br /><br />

        <input
          name="category"
          value={form.category}
          onChange={changeHandler}
          placeholder="Category"
          required
        />
        <br /><br />

        <textarea
          name="description"
          value={form.description}
          onChange={changeHandler}
          placeholder="Description"
          required
        />
        <br /><br />

        <input
          type="number"
          name="price"
          value={form.price}
          onChange={changeHandler}
          placeholder="Price"
          required
        />
        <br /><br />

        <input
          type="number"
          name="countInStock"
          value={form.countInStock}
          onChange={changeHandler}
          placeholder="Stock"
          required
        />
        <br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default AdminEditProduct;
