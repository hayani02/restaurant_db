import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM products ORDER BY id");
  res.json(result.rows);
});

// GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM products WHERE id=$1", [
    req.params.id,
  ]);
  if (!result.rows[0])
    return res.status(404).json({ message: "Product not found" });
  res.json(result.rows[0]);
});

// ADD PRODUCT (Admin)
router.post("/", protect, allowed("admin"), async (req, res) => {
  const { name, description, price, stock, type } = req.body;
  const result = await pool.query(
    "INSERT INTO products (name, description, price, stock, type) VALUES ($1,$2,$3,$4,$5) RETURNING *",
    [name, description, price, stock, type],
  );
  res.json(result.rows[0]);
});
app.post("/desserts", (req, res) => {
  const { name, description, price, image_url } = req.body;

  const sql =
    "INSERT INTO desserts (name, description, price, image_url) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, description, price, image_url], (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json({ message: "Dessert added successfully" });
    }
  });
});

// DELETE PRODUCT (Admin)
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);
  res.json({ message: "Product deleted successfully" });
});

export default router;
