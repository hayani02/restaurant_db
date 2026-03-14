import express from "express";
import { pool } from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import asyncHandler from "../middleware/async.middleware.js";

const router = express.Router();

// REGISTER
router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const exist = await pool.query("SELECT id FROM users WHERE email=$1", [
      email,
    ]);
    if (exist.rows.length)
      return res.status(400).json({ message: "Email exists" });

    const hashed = await bcrypt.hash(password, 10);
    await pool.query(
      "INSERT INTO users(name,email,password) VALUES ($1,$2,$3)",
      [name, email, hashed],
    );
    res.status(201).json({ message: "Registration successful" });
  }),
);

// LOGIN
router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const result = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);
    const user = result.rows[0];
    if (!user) return res.status(400).json({ message: "User not found" });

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
  }),
);

export default router;
