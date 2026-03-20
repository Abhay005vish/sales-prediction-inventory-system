const express = require("express");
const router = express.Router();

const {
  getTotalSales,
  getTopProduct,
  getLowStock
} = require("../controllers/dashboardController");

router.get("/total-sales", getTotalSales);
router.get("/top-product", getTopProduct);
router.get("/low-stock", getLowStock);

module.exports = router;