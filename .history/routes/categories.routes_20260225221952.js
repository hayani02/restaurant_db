import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL CATEGORIES
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM categories");

  res.json(result.rows);
});

// ADD CATEGORY (ADMIN)
router.post("/", protect, allowed("admin"), async (req, res) => {
  const { name } = req.body;

  await pool.query("INSERT INTO categories(name) VALUES ($1)", [name]);

  res.json("Category added");
});

// DELETE CATEGORY (ADMIN)
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM categories WHERE id=$1", [req.params.id]);

  res.json("Category deleted");
});

export default router;
