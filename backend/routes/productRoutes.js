const express = require("express");
const {
  createProduct,
  getProducts,
  getProductById,
   addToFavorites,
  removeFromFavorites,
  getMyFavorites,
  updateProduct,
  deleteProduct

} = require("../controllers/productController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createProduct);
router.get("/", getProducts);
router.put("/:id", protect, updateProduct);
router.delete("/:id", protect, deleteProduct);

router.get("/favorites/me", protect, getMyFavorites);
router.post("/:id/favorite", protect, addToFavorites);
router.delete("/:id/favorite", protect, removeFromFavorites);
router.get("/:id", getProductById);



module.exports = router;
