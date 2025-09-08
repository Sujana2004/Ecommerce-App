import express from "express";
import Item from "../models/Item.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

router.get("/", async (req, res) => {
  const { price, category } = req.query;
  let filter: any = {};
  if (price) filter.price = { $lte: price };
  if (category) filter.category = category;

  const items = await Item.find(filter);
  res.json(items);
});

router.put("/:id", auth, async (req, res) => {
  const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete("/:id", auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
