import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { protect } from "../middleware/auth.middleware.js";
import "../middleware/auth.middleware.js";
dotenv.config();

export const protect = (req, res, next) => {
  const token = req.header("x-auth-token");
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Token is not valid" });
  }
};
