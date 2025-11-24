const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const router = express.Router();

// GET all orders
router.get("/", async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

// GET order by id
router.get("/:id", async (req, res, next) => {
  try {
    const o = await Order.findById(req.params.id);
    res.json(o);
  } catch (err) {
    next(err);
  }
});

// CREATE ORDER + REDUCE STOCK
router.post("/", async (req, res, next) => {
  try {
    const { customerName, items } = req.body;

    // Reduce stock
    for (const i of items) {
      const product = await Product.findById(i.productId);
      product.stock -= i.quantity;
      await product.save();
    }

    const order = await Order.create({ customerName, items });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
