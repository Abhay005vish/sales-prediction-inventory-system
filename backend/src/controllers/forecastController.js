const Sale = require("../models/Sale");

// ✅ Predict Next 7 Days Sales
exports.getForecast = async (req, res) => {
  try {
    const sales = await Sale.find();

    if (sales.length === 0) {
      return res.json({ message: "No sales data available" });
    }

    // Calculate average daily sales
    const totalSales = sales.reduce((sum, sale) => sum + sale.quantity, 0);
    const avgSales = totalSales / sales.length;

    // Predict next 7 days
    const forecast = [];

    for (let i = 1; i <= 7; i++) {
      forecast.push({
        day: `Day ${i}`,
        predictedSales: Math.round(avgSales)
      });
    }

    res.json({ forecast });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};