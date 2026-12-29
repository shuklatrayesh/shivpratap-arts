import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes";
import categoryRoutes from "./routes/categoryRoutes";
import blogRoutes from "./routes/blogRoutes";
import adminRoutes from "./routes/adminRoutes";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

app.use(cors({
  origin: "http://localhost:8443",
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Shivpratap Arts Backend is running!");
});

app.use("/api/products", productRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/blogs", blogRoutes);

app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


