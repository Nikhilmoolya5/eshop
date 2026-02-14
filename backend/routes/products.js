import express from "express";
import Product from "../models/Product.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ PUBLIC: GET ALL PRODUCTS (SHOP PAGE)
router.get("/", async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// ✅ PUBLIC: GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// ✅ ADMIN: CREATE PRODUCT
router.post("/", protect, admin, async (req, res) => {
  const {
    name,
    image,
    brand,
    category,
    description,
    price,
    countInStock,
  } = req.body;

  const product = new Product({
    name,
    image,
    brand,
    category,
    description,
    price,
    countInStock,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// ✅ ADMIN: UPDATE PRODUCT
router.put("/:id", protect, admin, async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    Object.assign(product, req.body);
    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// ✅ ADMIN: DELETE PRODUCT
router.delete("/:id", protect, admin, async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: "Product removed" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

export default router;
