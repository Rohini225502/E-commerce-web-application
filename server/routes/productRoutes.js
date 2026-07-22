const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");

// Admin add product
router.post("/", protect, admin, addProduct);

// Everyone can view all products
router.get("/", getProducts);

// Get one product
router.get("/:id", getProductById);

// Update product (Admin)
router.put("/:id", protect, admin, updateProduct);

// Delete product (Admin)
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;