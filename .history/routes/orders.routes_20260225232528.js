import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// ADD order
router.post(
  "/add",
  protect,
  asyncHandler(async (req, res) => {
    const { items, total } = req.body; // items = [{ product_id, quantity, price }]
    if (!items || !total)
      return res.status(400).json({ message: "Items and total required" });

    const order = await pool.query(
      "INSERT INTO orders(user_id,total) VALUES ($1,$2) RETURNING id",
      [req.user.id, total],
    );
    const orderId = order.rows[0].id;

    for (let item of items) {
      await pool.query(
        "INSERT INTO order_items(order_id,product_id,quantity,price) VALUES ($1,$2,$3,$4)",
        [orderId, item.product_id, item.quantity, item.price],
      );
    }

    res.status(201).json({ message: "Order placed", orderId });
  }),
);

// GET user orders
router.get(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const result = await pool.query(
      "SELECT o.id, o.total, o.status, o.created_at, oi.product_id, oi.quantity, oi.price FROM orders o JOIN order_items oi ON o.id=oi.order_id WHERE o.user_id=$1",
      [userId],
    );
    res.json(result.rows);
  }),
);

export default router;
