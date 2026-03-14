import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// Get all categories
router.get(
  "/",
  asyncHandler(async (req, res) => {
    //!
    const result = await pool.query("SELECT * FROM categories ORDER BY id");
    res.json(result.rows);
  }),
);

// Add new category (admin only)
router.post(
  "/add",
  protect,
  allowed("admin"),
  asyncHandler(async (req, res) => {
    const { name } = req.body;
    const result = await pool.query(
      "INSERT INTO categories(name) VALUES ($1) RETURNING *",
      [name],
    );
    res.status(201).json(result.rows[0]);
  }),
);

export default router;
