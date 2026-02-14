import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function AdminCreateProduct() {
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    image: "",
    brand: "",
    category: "",
    description: "",
    price: "",
    countInStock: "",
  });

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/products",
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

      alert("✅ Product created successfully");
      navigate("/admin/products");
    } catch (error) {
      alert("❌ Product creation failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Product</h1>

      <form onSubmit={submitHandler}>
        <input name="name" placeholder="Name" onChange={changeHandler} required />
        <br /><br />

        <input name="image" placeholder="Image URL" onChange={changeHandler} required />
        <br /><br />

        <input name="brand" placeholder="Brand" onChange={changeHandler} required />
        <br /><br />

        <input name="category" placeholder="Category" onChange={changeHandler} required />
        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={changeHandler}
          required
        />
        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={changeHandler}
          required
        />
        <br /><br />

        <input
          type="number"
          name="countInStock"
          placeholder="Stock"
          onChange={changeHandler}
          required
        />
        <br /><br />

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default AdminCreateProduct;
