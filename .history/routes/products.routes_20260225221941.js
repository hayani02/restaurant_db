import express from "express";
import { pool } from "../db.js";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM products");

  res.json(result.rows);
});

// ADD PRODUCT (ADMIN)
router.post("/", protect, allowed("admin"), async (req, res) => {
  const { category_id, name, description, price, image } = req.body;

  await pool.query(
    "INSERT INTO products(category_id,name,description,price,image) VALUES ($1,$2,$3,$4,$5)",
    [category_id, name, description, price, image],
  );

  res.json("Product added");
});

// UPDATE PRODUCT (ADMIN)
router.put("/:id", protect, allowed("admin"), async (req, res) => {
  const { category_id, name, description, price, image } = req.body;

  await pool.query(
    "UPDATE products SET category_id=$1,name=$2,description=$3,price=$4,image=$5 WHERE id=$6",
    [category_id, name, description, price, image, req.params.id],
  );

  res.json("Product updated");
});

// DELETE PRODUCT (ADMIN)
router.delete("/:id", protect, allowed("admin"), async (req, res) => {
  await pool.query("DELETE FROM products WHERE id=$1", [req.params.id]);

  res.json("Product deleted");
});

export default router;
