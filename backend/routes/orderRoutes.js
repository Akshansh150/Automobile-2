import express from 'express'
import isAuth from '../middleware/isAuth.js'
import adminAuth from '../middleware/adminAuth.js'
import {
  allOrders,
  placeOrder,
  placeOrderRazorpay,
  updateStatus,
  userOrders,
  verifyRazorpay,
  cancelOrder
} from '../controller/orderController.js'

const orderRoutes = express.Router()

// ------------------------- USER ROUTES -------------------------

// Place COD order
orderRoutes.post('/placeorder', isAuth, placeOrder)

// Place Razorpay order
orderRoutes.post('/razorpay', isAuth, placeOrderRazorpay)

// Fetch user's orders
orderRoutes.post('/userorder', isAuth, userOrders)

// Verify Razorpay payment
orderRoutes.post('/verifyrazorpay', isAuth, verifyRazorpay)

// Cancel an unpaid and undelivered order
orderRoutes.post('/cancel', isAuth, cancelOrder)

// ------------------------- ADMIN ROUTES -------------------------

// Get all orders (Admin only)
orderRoutes.post('/list', adminAuth, allOrders)

// Update order status (Admin only)
orderRoutes.post('/status', adminAuth, updateStatus)

export default orderRoutes
