const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");

// @desc    Create a new rental order
// @route   POST /api/orders
// @access  Private (requires JWT)
const createOrder = async (req, res) => {
  try {
    const { products, customerInfo } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty. Please add at least one product.",
      });
    }

    if (
      !customerInfo ||
      !customerInfo.fullName ||
      !customerInfo.email ||
      !customerInfo.phone ||
      !customerInfo.address
    ) {
      return res.status(400).json({
        message: "Please fill in all customer information fields.",
      });
    }

    const verifiedItems = [];
    let totalAmount = 0;

    // Look up each product in MongoDB and calculate prices on the server
    // so clients cannot tamper with rental prices or order totals.
    for (const item of products) {
      if (!mongoose.Types.ObjectId.isValid(item.product)) {
        return res.status(400).json({
          message: "One of the product IDs in your order is invalid.",
        });
      }

      const dbProduct = await Product.findById(item.product);

      if (!dbProduct) {
        return res.status(404).json({
          message: "A product in your cart is no longer available.",
        });
      }

      if (!dbProduct.available) {
        return res.status(400).json({
          message: `${dbProduct.name} is currently unavailable for rent.`,
        });
      }

      const rentalDays = Number(item.rentalDays);
      const quantity = Number(item.quantity);

      if (!Number.isInteger(rentalDays) || rentalDays < 1) {
        return res.status(400).json({
          message: `Rental duration for ${dbProduct.name} must be at least 1 day.`,
        });
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: `Quantity for ${dbProduct.name} must be at least 1.`,
        });
      }

      const itemTotal = dbProduct.pricePerDay * rentalDays * quantity;
      totalAmount += itemTotal;

      verifiedItems.push({
        product: dbProduct._id,
        name: dbProduct.name,
        image: dbProduct.image,
        pricePerDay: dbProduct.pricePerDay,
        rentalDays,
        quantity,
        itemTotal,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      products: verifiedItems,
      customerInfo: {
        fullName: customerInfo.fullName.trim(),
        email: customerInfo.email.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
      },
      totalAmount,
      orderDate: new Date(),
      status: "Confirmed",
    });

    res.status(201).json({
      message: "Order placed successfully.",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error.message);
    res.status(500).json({
      message: "Failed to place order. Please try again.",
    });
  }
};

// @desc    Get all orders for the logged-in user
// @route   GET /api/orders/my-orders
// @access  Private (requires JWT)
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      orderDate: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Get my orders error:", error.message);
    res.status(500).json({
      message: "Failed to fetch your orders.",
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
};
