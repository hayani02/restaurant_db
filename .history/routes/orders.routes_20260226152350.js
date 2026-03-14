import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// Add new order
router.post(
  "/add", 
  protect,allowed("admin")
  asyncHandler (async (req, res) => {
    const { orders_id,  price } = req.body;
    const order_id = req.user.id;

    const orderResult = await pool.query(
      "INSERT INTO orders (order_id,price) VALUES($1,$2) RETURNING id",
      [order_id, price],
    );

    const orders_id = orderResult.rows[0].id;

    for (let item of items) {
      await pool.query(
        "INSERT INTO order_items(order_id,product_id,quantity,price) VALUES($1,$2,$3,$4)",
        [order_id, item.product_id, item.quantity, item.price],
      );
    }

    res.status(201).json({ message: "Order created", order_id });
  }),
);

// Get orders for logged-in user
router.get(
  "/user",
  protect,
  asyncHandler(async (req, res) => {
    const user_id = req.user.id;
    const orders = await pool.query("SELECT * FROM orders WHERE user_id=$1", [
      user_id,
    ]);
    res.json(orders.rows);
  }),
);

export default router;
