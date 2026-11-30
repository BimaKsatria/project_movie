
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/contentRoutes");
import reviewRoutes from "./src/routes/reviewRoutes.js";
import favoriteRoutes from "./src/routes/favoriteRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Validasi environment variable
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET belum diatur di .env");
}

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI belum diatur di .env");
}

// Middleware
app.use(cors());
app.use(express.json());

// Route utama
app.get("/", (req, res) => {
  res.json({
    message: "Backend Node.js + Express berhasil!",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/favorites", favoriteRoutes);

// Koneksi MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  });