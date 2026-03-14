import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL PRODUCTS + CATEGORY NAME
router.get("/", async (req, res) => {
  const result = await pool.query(`
    SELECT p.*, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    ORDER BY p.id DESC
  `);

  res.json(result.rows);
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  const result = await pool.query("SELECT * FROM products WHERE id=$1", [
    req.params.id,
  ]);

  if (!result.rows.length) return res.status(404).json("Product not found");

  res.json(result.rows[0]);
});

// ADD PRODUCT (ADMIN)
router.post("/", protect, allowed("admin"), async (req, res) => {
  const { category_id, name, description, price, image } = req.body;

  await pool.query(
    `INSERT INTO products(category_id, name, description, price, image)
     VALUES ($1,$2,$3,$4,$5)`,
    [category_id, name, description, price, image],
  );

  res.status(201).json({ message: "Product added successfully" });
});

// UPDATE PRODUCT
router.put("/:id", protect, allowed("admin"), async (req, res) => {
  const { category_id, name, description, price, image } = req.body;

  await pool.query(
    `UPDATE products
     SET category_id=$1, name=$2, description=$3, price=$4, image=$5
     WHERE id=$6`,
    [category_id, name, description, price, image, req.params.id],
  );

  res.json({ message: "Product updated successfully" });
});

// DELETE PRODUCT
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);
  res.json({ message: "Product deleted successfully" });
});

export default router;
