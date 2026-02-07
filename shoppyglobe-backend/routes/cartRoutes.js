import express from "express";
import Cart from "../models/Cart.js";
import protect from "../middlewares/authMiddlewares.js";

const router = express.Router();

router.post("/cart", protect, async (req, res) => {
  const item = new Cart({ ...req.body, userId: req.user.id });
  await item.save();
  res.json({ message: "Item added" });
});

router.put("/cart/:id", protect, async (req, res) => {
  await Cart.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Cart updated" });
});

router.delete("/cart/:id", protect, async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

export default router;
