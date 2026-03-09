import express from 'express';
import isAuth from '../middleware/isAuth.js';
import { addToCart, getUserCart, updateCart } from '../controller/cartController.js';

const cartRoutes = express.Router();

// Get user cart
cartRoutes.post('/get', isAuth, getUserCart);

// Add item to cart
cartRoutes.post('/add', isAuth, addToCart);

// Update item quantity in cart
cartRoutes.post('/update', isAuth, updateCart);

export default cartRoutes;
