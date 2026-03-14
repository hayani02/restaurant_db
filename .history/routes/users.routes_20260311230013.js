import express from "express";
import { pool } from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await pool.query(
    "SELECT id, email, password, role FROM users WHERE email=$1",
    [email],
  );
  if (!result.rows[0])
    return res.status(401).json({ message: "User not found" });

  const user = result.rows[0];
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );

  res.json({
    token,
    user: { id: user.id, email: user.email, role: user.role },
  });
});

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Missing fields" });

  const exist = await pool.query("SELECT id FROM users WHERE email=$1", [
    email,
  ]);
  if (exist.rows.length)
    return res.status(400).json({ message: "Email already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)",
    [name, email, hashedPassword, role || "cashier"],
  );
  res.status(201).json({ message: "Registration successful" });
});

// GET USERS (Admin)
router.get("/getUsers", protect, allowed("admin"), async (req, res) => {
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id",
  );
  res.json(result.rows);
});
router.get("/dashboard/user", protect, allowed("user", "admin"), (req, res) => {
  res.json("Welcome to user Dashboard");
});
router.get("/dashboard/admin", protect, allowed("admin"), (req, res) => {
  res.json({ message: "Welcome Admin Dashboard" });
});

// DELETE USER (Admin)
router.delete(
  "/deleteUser/:id",
  protect,
  allowed("admin"),
  async (req, res) => {
    const id = req.params.id;
    await pool.query("DELETE FROM users WHERE id=$1", [id]);
    res.json({ message: "User deleted successfully" });
  },
);

export default router;
