const Sale = require("../models/Sale");
const Product = require("../models/Product");

// ✅ Total Sales
exports.getTotalSales = async (req, res) => {
  try {
    const sales = await Sale.find();

    const total = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);

    res.json({ totalSales: total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Top Selling Product
exports.getTopProduct = async (req, res) => {
  try {
    const result = await Sale.aggregate([
      {
        $group: {
          _id: "$productId",
          totalSold: { $sum: "$quantity" }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 1 }
    ]);

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Low Stock Products
exports.getLowStock = async (req, res) => {
  try {
    const products = await Product.find({ stock: { $lt: 20 } });

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};