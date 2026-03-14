import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL CATEGORIES
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM categories ORDER BY id ASC");

  res.json(result.rows);
});

// ADD CATEGORY (ADMIN)
router.post("/", protect, allowed("admin"), async (req, res) => {
  const { name } = req.body;

  await pool.query("INSERT INTO categories(name) VALUES ($1)", [name]);

  res.status(201).json({ message: "Category added successfully" });
});

// UPDATE CATEGORY
router.put("/:id", protect, allowed("admin"), async (req, res) => {
  const { name } = req.body;

  await pool.query("UPDATE categories SET name=$1 WHERE id=$2", [
    name,
    req.params.id,
  ]);

  res.json({ message: "Category updated successfully" });
});

// DELETE CATEGORY
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM categories WHERE id=$1", [req.params.id]);

  res.json({ message: "Category deleted successfully" });
});

export default router;
