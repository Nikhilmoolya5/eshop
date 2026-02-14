// import express from "express";
// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import { protect, admin } from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * CREATE ORDER
//  */
// router.post("/", protect, async (req, res) => {
//   const order = new Order({
//     user: req.user._id,
//     orderItems: req.body.orderItems,
//     shippingAddress: req.body.shippingAddress,
//     paymentMethod: req.body.paymentMethod,
//     itemsPrice: req.body.itemsPrice,
//     taxPrice: req.body.taxPrice,
//     shippingPrice: req.body.shippingPrice,
//     totalPrice: req.body.totalPrice,
//   });

//   const createdOrder = await order.save();
//   res.status(201).json(createdOrder);
// });

// /**
//  * USER ORDERS
//  */
// router.get("/my", protect, async (req, res) => {
//   const orders = await Order.find({ user: req.user._id });
//   res.json(orders);
// });

// /**
//  * ADMIN – ALL ORDERS
//  */
// router.get("/", protect, admin, async (req, res) => {
//   const orders = await Order.find({}).populate("user", "name email");
//   res.json(orders);
// });

// /**
//  * GET ORDER BY ID
//  */
// router.get("/:id", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("user", "name email")
//     .populate("orderItems.product", "name countInStock");

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (
//     order.user._id.toString() !== req.user._id.toString() &&
//     !req.user.isAdmin
//   ) {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   res.json(order);
// });

// /**
//  * MARK AS PAID + STOCK REDUCTION
//  */
// router.put("/:id/pay", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) return res.status(404).json({ message: "Order not found" });
//   if (order.isPaid)
//     return res.status(400).json({ message: "Order already paid" });

//   // 🔥 STOCK LOGIC (CORRECT)
//   for (const item of order.orderItems) {
//     const product = await Product.findById(item.product);

//     if (!product) continue;

//     if (product.countInStock < item.qty) {
//       return res
//         .status(400)
//         .json({ message: `Insufficient stock for ${product.name}` });
//     }

//     product.countInStock -= item.qty;
//     await product.save();
//   }

//   order.isPaid = true;
//   order.paidAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// /**
//  * MARK AS DELIVERED (ADMIN)
//  */
// router.put("/:id/deliver", protect, admin, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) return res.status(404).json({ message: "Order not found" });
//   if (!order.isPaid)
//     return res.status(400).json({ message: "Order not paid yet" });

//   order.isDelivered = true;
//   order.deliveredAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// export default router;
// import express from "express";
// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import { protect, admin } from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * ============================
//  * CREATE ORDER
//  * ============================
//  */
// router.post("/", protect, async (req, res) => {
//   try {
//     const {
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     } = req.body;

//     // 🔒 CRITICAL GUARD (PREVENTS CRASH)
//     if (!orderItems || orderItems.length === 0) {
//       return res.status(400).json({ message: "No order items" });
//     }

//     // 🔒 ENSURE EVERY ITEM HAS PRODUCT ID
//     for (const item of orderItems) {
//       if (!item.product) {
//         return res
//           .status(400)
//           .json({ message: "Order item missing product ID" });
//       }
//     }

//     const order = new Order({
//       user: req.user._id,
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     });

//     const createdOrder = await order.save();
//     res.status(201).json(createdOrder);
//   } catch (error) {
//     console.error("ORDER CREATE ERROR:", error);
//     res.status(500).json({ message: "Order creation failed" });
//   }
// });

// /**
//  * ============================
//  * USER ORDERS
//  * ============================
//  */
// router.get("/my", protect, async (req, res) => {
//   const orders = await Order.find({ user: req.user._id });
//   res.json(orders);
// });

// /**
//  * ============================
//  * ADMIN – ALL ORDERS
//  * ============================
//  */
// router.get("/", protect, admin, async (req, res) => {
//   const orders = await Order.find({}).populate("user", "name email");
//   res.json(orders);
// });

// /**
//  * ============================
//  * GET ORDER BY ID
//  * ============================
//  */
// router.get("/:id", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("user", "name email")
//     .populate("orderItems.product", "name countInStock");

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (
//     order.user._id.toString() !== req.user._id.toString() &&
//     !req.user.isAdmin
//   ) {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   res.json(order);
// });

// /**
//  * ============================
//  * MARK AS PAID + STOCK REDUCTION
//  * ============================
//  */
// router.put("/:id/pay", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (order.isPaid) {
//     return res.status(400).json({ message: "Order already paid" });
//   }

//   // 🔥 STOCK REDUCTION (SAFE)
//   for (const item of order.orderItems) {
//     const product = await Product.findById(item.product);

//     if (!product) continue;

//     if (product.countInStock < item.qty) {
//       return res.status(400).json({
//         message: `Insufficient stock for ${product.name}`,
//       });
//     }

//     product.countInStock -= item.qty;
//     await product.save();
//   }

//   order.isPaid = true;
//   order.paidAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// /**
//  * ============================
//  * MARK AS DELIVERED (ADMIN)
//  * ============================
//  */
// router.put("/:id/deliver", protect, admin, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (!order.isPaid) {
//     return res.status(400).json({ message: "Order not paid yet" });
//   }

//   order.isDelivered = true;
//   order.deliveredAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// export default router;
// import express from "express";
// import Razorpay from "razorpay";
// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import { protect, admin } from "../middleware/authMiddleware.js";

// const router = express.Router();

// /**
//  * ⭐ RAZORPAY INSTANCE
//  */
// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });


// /**
//  * ============================
//  * ⭐ CREATE RAZORPAY ORDER
//  * ============================
//  */
// // router.post("/razorpay", protect, async (req, res) => {
// //   try {
// //     const { amount } = req.body;

// //     const options = {
// //       amount: amount * 100, // Razorpay expects paise
// //       currency: "INR",
// //       receipt: "receipt_" + Date.now(),
// //     };

// //     const order = await razorpay.orders.create(options);

// //     res.json(order);
// //   } catch (error) {
// //     console.error("RAZORPAY ERROR:", error);
// //     res.status(500).json({ message: "Razorpay order creation failed" });
// //   }
// // });
// router.post("/create-razorpay-order", protect, async (req, res) => {
//   try {

//     if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
//       return res.status(500).json({ message: "Razorpay keys missing" });
//     }

//     const razorpay = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });

//     const options = {
//       amount: req.body.amount,
//       currency: "INR",
//       receipt: "receipt_" + Date.now(),
//     };

//     const order = await razorpay.orders.create(options);

//     res.json(order);

//   } catch (error) {
//     console.error("RAZORPAY ORDER ERROR:", error);
//     res.status(500).json({ message: "Razorpay order creation failed" });
//   }
// });
// router.post("/create-razorpay-order", protect, async (req, res) => {
//   try {

//     if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
//       return res.status(500).json({ message: "Razorpay keys missing" });
//     }

//     const razorpay = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });

//     const options = {
//       amount: req.body.amount,
//       currency: "INR",
//       receipt: "receipt_" + Date.now(),
//     };

//     const order = await razorpay.orders.create(options);

//     res.json(order);

//   } catch (error) {
//     console.error("RAZORPAY ORDER ERROR:", error);
//     res.status(500).json({ message: "Razorpay order creation failed" });
//   }
// });


// /**
//  * ============================
//  * CREATE ORDER
//  * ============================
//  */
// router.post("/", protect, async (req, res) => {
//   try {
//     const {
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     } = req.body;

//     if (!orderItems || orderItems.length === 0) {
//       return res.status(400).json({ message: "No order items" });
//     }

//     for (const item of orderItems) {
//       if (!item.product) {
//         return res
//           .status(400)
//           .json({ message: "Order item missing product ID" });
//       }
//     }

//     const order = new Order({
//       user: req.user._id,
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     });

//     const createdOrder = await order.save();
//     res.status(201).json(createdOrder);
//   } catch (error) {
//     console.error("ORDER CREATE ERROR:", error);
//     res.status(500).json({ message: "Order creation failed" });
//   }
// });


// /**
//  * ============================
//  * USER ORDERS
//  * ============================
//  */
// router.get("/my", protect, async (req, res) => {
//   const orders = await Order.find({ user: req.user._id });
//   res.json(orders);
// });


// /**
//  * ============================
//  * ADMIN – ALL ORDERS
//  * ============================
//  */
// router.get("/", protect, admin, async (req, res) => {
//   const orders = await Order.find({}).populate("user", "name email");
//   res.json(orders);
// });


// /**
//  * ============================
//  * GET ORDER BY ID
//  * ============================
//  */
// router.get("/:id", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("user", "name email")
//     .populate("orderItems.product", "name countInStock");

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (
//     order.user._id.toString() !== req.user._id.toString() &&
//     !req.user.isAdmin
//   ) {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   res.json(order);
// });


// /**
//  * ============================
//  * MARK AS PAID + STOCK REDUCTION
//  * ============================
//  */
// router.put("/:id/pay", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (order.isPaid) {
//     return res.status(400).json({ message: "Order already paid" });
//   }

//   for (const item of order.orderItems) {
//     const product = await Product.findById(item.product);

//     if (!product) continue;

//     if (product.countInStock < item.qty) {
//       return res.status(400).json({
//         message: `Insufficient stock for ${product.name}`,
//       });
//     }

//     product.countInStock -= item.qty;
//     await product.save();
//   }

//   order.isPaid = true;
//   order.paidAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });


// /**
//  * ============================
//  * MARK AS DELIVERED (ADMIN)
//  * ============================
//  */
// router.put("/:id/deliver", protect, admin, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (!order.isPaid) {
//     return res.status(400).json({ message: "Order not paid yet" });
//   }

//   order.isDelivered = true;
//   order.deliveredAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// export default router;
// import express from "express";
// import Razorpay from "razorpay";
// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import { protect, admin } from "../middleware/authMiddleware.js";

// const router = express.Router();


// /**
//  * ============================
//  * ⭐ CREATE RAZORPAY ORDER
//  * ============================
//  */
// router.post("/razorpay", protect, async (req, res) => {
//   try {

//     if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
//       return res.status(500).json({ message: "Razorpay keys missing" });
//     }

//     const razorpay = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });

//     const options = {
//       // amount: req.body.amount * 100, // ✅ convert to paise
//      amount: Math.round(Number(req.body.amount) * 100),

//       currency: "INR",
//       receipt: "receipt_" + Date.now(),
//     };

//     const order = await razorpay.orders.create(options);

//     res.json(order);

//   } catch (error) {
//     console.error("RAZORPAY ORDER ERROR:", error);
//     res.status(500).json({ message: "Razorpay order creation failed" });
//   }
// });


// /**
//  * ============================
//  * CREATE ORDER
//  * ============================
//  */
// router.post("/", protect, async (req, res) => {
//   try {
//     const {
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     } = req.body;

//     if (!orderItems || orderItems.length === 0) {
//       return res.status(400).json({ message: "No order items" });
//     }

//     for (const item of orderItems) {
//       if (!item.product) {
//         return res
//           .status(400)
//           .json({ message: "Order item missing product ID" });
//       }
//     }

//     const order = new Order({
//       user: req.user._id,
//       orderItems,
//       shippingAddress,
//       paymentMethod,
//       itemsPrice,
//       taxPrice,
//       shippingPrice,
//       totalPrice,
//     });

//     const createdOrder = await order.save();
//     res.status(201).json(createdOrder);

//   } catch (error) {
//     console.error("ORDER CREATE ERROR:", error);
//     res.status(500).json({ message: "Order creation failed" });
//   }
// });


// /**
//  * USER ORDERS
//  */
// router.get("/my", protect, async (req, res) => {
//   const orders = await Order.find({ user: req.user._id });
//   res.json(orders);
// });


// /**
//  * ADMIN – ALL ORDERS
//  */
// router.get("/", protect, admin, async (req, res) => {
//   const orders = await Order.find({}).populate("user", "name email");
//   res.json(orders);
// });


// /**
//  * GET ORDER BY ID
//  */
// router.get("/:id", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("user", "name email")
//     .populate("orderItems.product", "name countInStock");

//   if (!order) return res.status(404).json({ message: "Order not found" });

//   if (
//     order.user._id.toString() !== req.user._id.toString() &&
//     !req.user.isAdmin
//   ) {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   res.json(order);
// });


// /**
//  * MARK AS PAID + STOCK REDUCTION
//  */
// router.put("/:id/pay", protect, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) return res.status(404).json({ message: "Order not found" });

//   if (order.isPaid)
//     return res.status(400).json({ message: "Order already paid" });

//   for (const item of order.orderItems) {
//     const product = await Product.findById(item.product);

//     if (!product) continue;

//     if (product.countInStock < item.qty) {
//       return res.status(400).json({
//         message: `Insufficient stock for ${product.name}`,
//       });
//     }

//     product.countInStock -= item.qty;
//     await product.save();
//   }

//   order.isPaid = true;
//   order.paidAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });


// /**
//  * MARK AS DELIVERED (ADMIN)
//  */
// router.put("/:id/deliver", protect, admin, async (req, res) => {
//   const order = await Order.findById(req.params.id);

//   if (!order) return res.status(404).json({ message: "Order not found" });

//   if (!order.isPaid)
//     return res.status(400).json({ message: "Order not paid yet" });

//   order.isDelivered = true;
//   order.deliveredAt = Date.now();

//   const updatedOrder = await order.save();
//   res.json(updatedOrder);
// });

// export default router;
import express from "express";
import Razorpay from "razorpay";
import crypto from "crypto";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import { sendPaymentSuccessEmail } from "../utils/sendEmail.js";

const router = express.Router();

/**
 * ============================
 * ⭐ CREATE RAZORPAY ORDER
 * ============================
 */
router.post("/razorpay", protect, async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: Math.round(Number(req.body.amount) * 100),
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order);

  } catch (error) {
    console.error("RAZORPAY ORDER ERROR:", error);
    res.status(500).json({ message: "Razorpay order creation failed" });
  }
});

/**
 * ============================
 * CREATE ORDER (Always unpaid)
 * ============================
 */
router.post("/", protect, async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = req.body;

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: false,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } catch (error) {
    res.status(500).json({ message: "Order creation failed" });
  }
});

/**
 * ============================
 * ⭐ VERIFY PAYMENT + STOCK REDUCTION
 * ============================
 */
router.post("/verify-payment", protect, async (req, res) => {
  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid payment signature" });
    }

    // const order = await Order.findById(orderId);
    const order = await Order.findById(orderId).populate("user", "email");


    if (!order) return res.status(404).json({ message: "Order not found" });

    // ⭐ STOCK REDUCTION HERE
    for (const item of order.orderItems) {
      const product = await Product.findById(item.product);

      if (!product) continue;

      if (product.countInStock < item.qty) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }

      product.countInStock -= item.qty;
      await product.save();
    }

    // order.isPaid = true;
    // order.paidAt = Date.now();

    // await order.save();
    order.isPaid = true;
order.paidAt = Date.now();

await order.save();

// ⭐ SEND EMAIL
await sendPaymentSuccessEmail(order.user.email, order);

    res.json({ success: true });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Payment verification failed" });
  }
});

/**
 * USER ORDERS
 */
router.get("/my", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

/**
 * ADMIN – ALL ORDERS
 */
router.get("/", protect, admin, async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email");
  res.json(orders);
});

/**
 * GET ORDER BY ID
 */
router.get("/:id", protect, async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("orderItems.product", "name countInStock");

  if (!order) return res.status(404).json({ message: "Order not found" });

  res.json(order);
});

/**
 * ADMIN – MARK AS PAID
 */
router.put("/:id/pay", protect, admin, async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) return res.status(404).json({ message: "Order not found" });

  order.isPaid = true;
  order.paidAt = Date.now();

  const updatedOrder = await order.save();
  res.json(updatedOrder);
});


/**
 * MARK AS DELIVERED
 */
router.put("/:id/deliver", protect, admin, async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) return res.status(404).json({ message: "Order not found" });

  order.isDelivered = true;
  order.deliveredAt = Date.now();

  const updatedOrder = await order.save();
  res.json(updatedOrder);
});

/**
 * CANCEL ORDER (USER)
 */
router.put("/:id/cancel", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    // Only order owner can cancel
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Cannot cancel delivered orders
    if (order.isDelivered) {
      return res.status(400).json({
        message: "Delivered orders cannot be cancelled",
      });
    }

    order.isCancelled = true;
    order.cancelledAt = Date.now();

    await order.save();

    res.json({ message: "Order cancelled successfully" });

  } catch (error) {
    res.status(500).json({ message: "Cancellation failed" });
  }
});

export default router;
