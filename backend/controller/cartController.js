import User from "../model/userModel.js";

// ✅ Add to Cart (no size)
export const addToCart = async (req, res) => {
  try {
    const { itemId } = req.body;

    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }

    await User.findByIdAndUpdate(req.userId, { cartData });
    return res.status(201).json({ message: "Added to cart" });
  } catch (error) {
    console.error("addToCart error:", error);
    return res.status(500).json({ message: "addToCart error" });
  }
};

// ✅ Update Cart (change quantity or remove)
export const updateCart = async (req, res) => {
  try {
    const { itemId, quantity } = req.body;

    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (quantity > 0) {
      cartData[itemId] = quantity;
    } else {
      delete cartData[itemId]; // Remove item if quantity is 0
    }

    await User.findByIdAndUpdate(req.userId, { cartData });
    return res.status(200).json({ message: "Cart updated" });
  } catch (error) {
    console.error("updateCart error:", error);
    return res.status(500).json({ message: "updateCart error" });
  }
};

// ✅ Get User Cart
export const getUserCart = async (req, res) => {
  try {
    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(userData.cartData || {});
  } catch (error) {
    console.error("getUserCart error:", error);
    return res.status(500).json({ message: "getUserCart error" });
  }
};
