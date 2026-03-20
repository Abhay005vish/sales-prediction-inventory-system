const Sale = require("../models/Sale");
const Product = require("../models/Product");

// ✅ Record Sale
exports.addSale = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Find product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    // Reduce stock
    product.stock -= quantity;
    await product.save();

    // Create sale
    const sale = new Sale({
      productId,
      quantity,
      totalPrice: quantity * product.price
    });

    await sale.save();

    res.status(201).json({
      message: "Sale recorded successfully",
      sale
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};