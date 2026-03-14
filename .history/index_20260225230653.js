import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js"; // الكود اللي بعتيه
import cors from "cors";

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Error handler middleware (لتسهيل اكتشاف الأخطاء)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message });
});

// Start server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
