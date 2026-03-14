import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL USERS (ADMIN)
router.get("/", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id DESC",
  );

  res.json(result.rows);
});

// DELETE USER
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM users WHERE id=$1", [req.params.id]);
  res.json({ message: "User deleted successfully" });
});

// ADMIN DASHBOARD STATS
router.get("/stats/dashboard", protect, allowed("admin"), async (req, res) => {
  const users = await pool.query("SELECT COUNT(*) FROM users");
  const products = await pool.query("SELECT COUNT(*) FROM products");
  const orders = await pool.query("SELECT COUNT(*) FROM orders");
  const revenue = await pool.query(
    "SELECT COALESCE(SUM(total),0) AS total FROM orders WHERE status='completed'",
  );

  res.json({
    totalUsers: users.rows[0].count,
    totalProducts: products.rows[0].count,
    totalOrders: orders.rows[0].count,
    totalRevenue: revenue.rows[0].total,
  });
});

export default router;
