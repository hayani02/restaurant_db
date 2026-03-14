import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import productsRoutes from "./routes/products.routes.js";
import ordersRoutes from "./routes/orders.routes.js";

dotenv.config();
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API WORKING");
});
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/orders", ordersRoutes);

const PORT = process.env.PORT || 7000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
