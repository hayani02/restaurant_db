import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// CREATE ORDER
router.post("/", protect, async (req, res) => {
  const { items, total } = req.body;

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

  res.json("Order created");
});

// GET MY ORDERS
router.get("/my", protect, async (req, res) => {
  const result = await pool.query("SELECT * FROM orders WHERE user_id=$1", [
    req.user.id,
  ]);

  res.json(result.rows);
});

// GET ALL ORDERS (ADMIN)
router.get("/", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query("SELECT * FROM orders");

  res.json(result.rows);
});

export default router;
