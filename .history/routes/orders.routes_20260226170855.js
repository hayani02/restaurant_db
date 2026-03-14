import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL ORDERS (Admin)
router.get("/", protect, allowed("admin"), async (req, res) => {
  const orders = await pool.query("SELECT * FROM orders ORDER BY id DESC");
  res.json(orders.rows);
});

// CREATE ORDER
router.post("/", protect, async (req, res) => {
  const { items } = req.body; // [{ product_id, quantity }]
  const user_id = req.user.id;

  try {
    let total = 0;
    for (const item of items) {
      const product = await pool.query(
        "SELECT price FROM products WHERE id=$1",
        [item.product_id],
      );
      total += product.rows[0].price * item.quantity;
    }

    const newOrder = await pool.query(
      "INSERT INTO orders (user_id, total_amount) VALUES ($1,$2) RETURNING *",
      [user_id, total],
    );

    const order_id = newOrder.rows[0].id;

    for (const item of items) {
      const product = await pool.query(
        "SELECT price FROM products WHERE id=$1",
        [item.product_id],
      );
      await pool.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4)",
        [order_id, item.product_id, item.quantity, product.rows[0].price],
      );
    }

    // Create dummy payment
    await pool.query("INSERT INTO payments (order_id) VALUES ($1)", [order_id]);

    res.json({ order_id, message: "Order created successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
