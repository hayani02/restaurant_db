import express from "express";
import { pool } from "../db.js";
import asyncHandler from "../middleware/async.middleware.js";

const router = express.Router();

// GET all products
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  }),
);

export default router;
