import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL USERS (ADMIN)
router.get("/", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query("SELECT id, name, email, role FROM users");

  res.json(result.rows);
});

// DELETE USER
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM users WHERE id=$1", [req.params.id]);

  res.json("User deleted");
});

export default router;
