import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// Get all products
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.json(result.rows);
  }),
);

// Add new product (admin only)
router.post(
  "/add",
  protect,
  allowed("admin"),
  asyncHandler(async (req, res) => {
    const { category_id, name, description, price, image } = req.body;
    const result = await pool.query(
      "INSERT INTO products(category_id,name,description,price,image) VALUES($1,$2,$3,$4,$5) RETURNING *",
      [category_id, name, description, price, image],
    );
    res.status(201).json(result.rows[0]);
  }),
);

export default router;
