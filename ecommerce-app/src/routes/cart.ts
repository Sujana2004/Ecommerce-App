import express from "express";
import Cart from "../models/Cart.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/add", auth, async (req: any, res) => {
  const { itemId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });

  if (!cart) {
    cart = new Cart({ userId: req.user.id, items: [{ itemId, quantity }] });
  } else {
    const idx = cart.items.findIndex((i: any) => i.itemId.toString() === itemId);
    if (idx > -1) {
      if (cart.items[idx]) {
        cart.items[idx].quantity += quantity;
      }
    } else {
      cart.items.push({ itemId, quantity });
    }
  }
  await cart.save();
  res.json(cart);
});

router.get("/", auth, async (req: any, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("items.itemId");
  res.json(cart);
});

router.post("/remove", auth, async (req: any, res) => {
  const { itemId } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) return res.status(404).json({ error: "Cart not found" });

  cart.items.pull({ itemId });
  await cart.save();
  res.json(cart);
});

export default router;
