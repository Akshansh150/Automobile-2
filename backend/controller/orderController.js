import Order from "../model/orderModel.js";
import User from "../model/userModel.js";
import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const currency = "INR";

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ------------------------- USER CONTROLLERS -------------------------

// Place Order - COD
export const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.userId;

    const newOrder = new Order({
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      status: "Order Placed",
      date: Date.now()
    });

    await newOrder.save();

    // Clear user's cart
    await User.findByIdAndUpdate(userId, { cartData: {} });

    return res.status(201).json({ message: "Order placed successfully", orderId: newOrder._id });
  } catch (error) {
    console.error("placeOrder error:", error);
    return res.status(500).json({ message: "Failed to place order" });
  }
};

// Place Order - Razorpay
export const placeOrderRazorpay = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.userId;

    const newOrder = new Order({
      userId,
      items,
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: false,
      status: "Order Placed",
      date: Date.now()
    });

    await newOrder.save();

    const options = {
      amount: amount * 100, // convert to paise
      currency,
      receipt: newOrder._id.toString(),
    };

    const order = await razorpayInstance.orders.create(options);

    return res.status(200).json(order);
  } catch (error) {
    console.error("placeOrderRazorpay error:", error);
    return res.status(500).json({ message: "Razorpay order creation failed" });
  }
};

// Verify Razorpay Payment
export const verifyRazorpay = async (req, res) => {
  try {
    const userId = req.userId;
    const { razorpay_order_id } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (!orderInfo || !orderInfo.receipt) {
      return res.status(400).json({ message: "Invalid Razorpay order data" });
    }

    if (orderInfo.status === "paid") {
      await Order.findByIdAndUpdate(orderInfo.receipt, { payment: true });
      await User.findByIdAndUpdate(userId, { cartData: {} });

      return res.status(200).json({ message: "Payment verified and updated" });
    } else {
      return res.status(400).json({ message: "Payment not completed" });
    }
  } catch (error) {
    console.error("verifyRazorpay error:", error);
    return res.status(500).json({ message: "Payment verification failed" });
  }
};

// Get Orders of Logged-in User
export const userOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    console.log(`📦 Found ${orders.length} orders for user ${userId}`);

    return res.status(200).json(orders);
  } catch (error) {
    console.error("userOrders error:", error);
    return res.status(500).json({ message: "Failed to fetch orders" });
  }
};

// Cancel Order (Only if unpaid & not delivered)
export const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.payment || order.status === "Delivered") {
      return res.status(400).json({ success: false, message: "Cannot cancel paid or delivered order" });
    }

    order.status = "Cancelled";
    await order.save();

    return res.status(200).json({ success: true, message: "Order cancelled successfully" });
  } catch (error) {
    console.error("cancelOrder error:", error);
    return res.status(500).json({ success: false, message: "Order cancellation failed" });
  }
};

// ------------------------- ADMIN CONTROLLERS -------------------------

// Get All Orders (Admin)
export const allOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.status(200).json(orders);
  } catch (error) {
    console.error("allOrders error:", error);
    return res.status(500).json({ message: "Failed to fetch all orders" });
  }
};

// Update Order Status (Admin)
export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(orderId, { status });

    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json({ message: "Order status updated" });
  } catch (error) {
    console.error("updateStatus error:", error);
    return res.status(500).json({ message: "Failed to update status" });
  }
};
