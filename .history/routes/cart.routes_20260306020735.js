import express from "express";
import { pool } from "../db.js";
import { protect } from "../backend/middleware/auth.middleware.js";

const router = express.Router();

// جلب عناصر السلة للمستخدم
router.get("/", protect, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id, p.name, p.price, c.quantity
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [req.user.id],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// تعديل الكمية
router.put("/:id", protect, async (req, res) => {
  const { quantity } = req.body;
  const cartId = req.params.id;
  try {
    await pool.query("UPDATE cart SET quantity=$1 WHERE id=$2 AND user_id=$3", [
      quantity,
      cartId,
      req.user.id,
    ]);
    res.json({ message: "Quantity updated" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// حذف عنصر من السلة
router.delete("/:id", protect, async (req, res) => {
  const cartId = req.params.id;
  try {
    await pool.query("DELETE FROM cart WHERE id=$1 AND user_id=$2", [
      cartId,
      req.user.id,
    ]);
    res.json({ message: "Item removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
