import uploadOnCloudinary from "../config/cloudinary.js";
import Product from "../model/productModel.js";

// Add a new product
export const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, bestseller } = req.body;

    // Upload images to Cloudinary
    const image1 = await uploadOnCloudinary(req.files.image1[0].path);
    const image2 = await uploadOnCloudinary(req.files.image2[0].path);
    const image3 = await uploadOnCloudinary(req.files.image3[0].path);
    const image4 = await uploadOnCloudinary(req.files.image4[0].path);

    // Prepare product data
    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      bestseller: bestseller === "true",
      date: Date.now(),
      image1,
      image2,
      image3,
      image4,
    };

    // Save to database
    const product = await Product.create(productData);
    return res.status(201).json(product);
  } catch (error) {
    console.error("AddProduct error", error);
    return res.status(500).json({ message: `AddProduct error: ${error}` });
  }
};

// List all products
export const listProduct = async (req, res) => {
  try {
    const products = await Product.find({});
    return res.status(200).json(products);
  } catch (error) {
    console.error("ListProduct error", error);
    return res.status(500).json({ message: `ListProduct error: ${error}` });
  }
};

// Remove a product by ID
export const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    return res.status(200).json(deletedProduct);
  } catch (error) {
    console.error("RemoveProduct error", error);
    return res.status(500).json({ message: `RemoveProduct error: ${error}` });
  }
};
