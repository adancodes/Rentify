const mongoose = require("mongoose");
const Product = require("../models/Product");

// @desc    Get all products (optionally filtered by category)
// @route   GET /api/products
// @access  Public
const getAllProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: 1 });
    res.status(200).json(products);
  } catch (error) {
    console.error("Get products error:", error.message);
    res.status(500).json({
      message: "Failed to fetch products from the database.",
    });
  }
};

// @desc    Get a single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID format.",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Get product by ID error:", error.message);
    res.status(500).json({
      message: "Failed to fetch product details.",
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
};
