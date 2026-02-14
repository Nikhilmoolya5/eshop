// import Order from "../models/Order.js";

// // ===============================
// // CREATE ORDER (USER)
// // ===============================
// export const createOrder = async (req, res) => {
//   const {
//     orderItems,
//     shippingAddress,
//     paymentMethod,
//     itemsPrice,
//     taxPrice,
//     shippingPrice,
//     totalPrice,
//   } = req.body;

//   if (orderItems && orderItems.length === 0) {
//     return res.status(400).json({ message: "No order items" });
//   }

//   const order = new Order({
//     user: req.user._id,
//     orderItems,
//     shippingAddress,
//     paymentMethod,
//     itemsPrice,
//     taxPrice,
//     shippingPrice,
//     totalPrice,
//   });

//   const createdOrder = await order.save();
//   res.status(201).json(createdOrder);
// };

// // ===============================
// // GET ORDER BY ID
// // ===============================
// export const getOrderById = async (req, res) => {
//   const order = await Order.findById(req.params.id).populate(
//     "user",
//     "name email"
//   );

//   if (order) {
//     res.json(order);
//   } else {
//     res.status(404).json({ message: "Order not found" });
//   }
// };

// // ===============================
// // GET LOGGED-IN USER ORDERS
// // ===============================
// export const getMyOrders = async (req, res) => {
//   const orders = await Order.find({ user: req.user._id });
//   res.json(orders);
// };

// // ===============================
// // UPDATE ORDER TO PAID
// // ===============================
// export const updateOrderToPaid = async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (order) {
//     order.isPaid = true;
//     order.paidAt = Date.now();

//     const updatedOrder = await order.save();
//     res.json(updatedOrder);
//   } else {
//     res.status(404).json({ message: "Order not found" });
//   }
// };

// // ===============================
// // ADMIN – GET ALL ORDERS ✅
// // ===============================
// export const getAllOrders = async (req, res) => {
//   const orders = await Order.find({})
//     .populate("user", "name email");

//   res.json(orders);
// };
import Order from "../models/Order.js";
import Razorpay from "razorpay";

// ⭐ Razorpay Instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ===============================
// CREATE ORDER (USER)
// ===============================
export const createOrder = async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid,
      paidAt,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: "No order items" });
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid,
      paidAt,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// ⭐ CREATE RAZORPAY ORDER
// ===============================
export const createRazorpayOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // paise
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ===============================
// GET ORDER BY ID
// ===============================
export const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "name email"
  );

  if (order) res.json(order);
  else res.status(404).json({ message: "Order not found" });
};

// ===============================
// GET MY ORDERS
// ===============================
export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};

// ===============================
// UPDATE ORDER TO PAID
// ===============================
export const updateOrderToPaid = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: "Order not found" });
  }
};

// ===============================
// ADMIN – GET ALL ORDERS
// ===============================
export const getAllOrders = async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email");
  res.json(orders);
};
