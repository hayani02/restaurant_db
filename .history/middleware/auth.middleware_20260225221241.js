import jwt from "jsonwebtoken";
import { pool } from "../db.js";

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json("Not authorized");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const result = await pool.query("SELECT id, role FROM users WHERE id=$1", [
      decoded.id,
    ]);

    req.user = result.rows[0];

    next();
  } catch (err) {
    res.status(401).json("Invalid token");
  }
};
