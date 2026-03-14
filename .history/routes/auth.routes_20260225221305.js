import express from "express";
import { pool } from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { protect } from "../middleware/auth.middleware.js";
import allowed from "../middleware/role.middleware.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exist = await pool.query("SELECT id FROM users WHERE email=$1", [
    email,
  ]);

  if (exist.rows.length) return res.status(400).json("Email already exists");

  const hashed = await bcrypt.hash(password, 10);

  await pool.query("INSERT INTO users(name,email,password) VALUES ($1,$2,$3)", [
    name,
    email,
    hashed,
  ]);

  res.status(201).json("Registration successful");
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    "SELECT id,email,password,role FROM users WHERE email=$1",
    [email],
  );

  const user = result.rows[0];
  if (!user) return res.status(400).json("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json("Wrong password");

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({
    token,
    user: { id: user.id, email: user.email, role: user.role },
  });
});

// DASHBOARDS
router.get("/dashboard/admin", protect, allowed("admin"), (req, res) => {
  res.json("Welcome Admin");
});

router.get("/dashboard/user", protect, allowed("user", "admin"), (req, res) => {
  res.json("Welcome User");
});

export default router;
