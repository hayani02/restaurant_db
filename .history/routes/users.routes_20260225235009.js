import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// Get all users (admin only)
router.get(
  "/",
  protect,
  allowed("admin"),
  asyncHandler(async (req, res) => {
    const result = await pool.query(
      "SELECT id, name, email, role FROM users ORDER BY id",
    );
    res.json(result.rows);
  }),
);

export default router;
