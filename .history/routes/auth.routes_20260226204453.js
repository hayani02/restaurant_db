import express from "express";
import { pool } from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * تسجيل مستخدم جديد
 */
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "Some fields are missing" });
  }

  try {
    // التحقق إذا المستخدم موجود مسبقًا
    const exist = await pool.query("SELECT id FROM users WHERE email=$1", [
      email,
    ]);
    if (exist.rows.length) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // تشفير كلمة السر
    const hashedPassword = await bcrypt.hash(password, 10);

    // إدخال المستخدم الجديد
    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4)",
      [name, email, hashedPassword, role.toLowerCase()], // نضمن الحروف الصغيرة
    );

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * تسجيل الدخول
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // جلب المستخدم من DB
    const result = await pool.query(
      "SELECT id, email, password, role FROM users WHERE email=$1",
      [email],
    );

    const user = result.rows[0];
    if (!user) return res.status(400).json({ message: "User not found" });

    // التحقق من كلمة السر
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Wrong password" });

    // إنشاء JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * مثال route محمي
 */
router.get("/dashboard/user", protect, allwed("user", "admin"), (req, res) => {
  res.json({ message: "Welcome to user Dashboard" });
});
router.get("/dashboard/admin", protect, allwed("admin"), (req, res) => {
  res.json({ message: "Welcome to admin Dashboard" });
});

export default router;
