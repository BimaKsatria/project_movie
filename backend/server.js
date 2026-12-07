
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./src/routes/authRoutes.js";
import contentRoutes from "./src/routes/contentRoutes.js";
import reviewRoutes from "./src/routes/reviewRoutes.js";
import favoriteRoutes from "./src/routes/favoriteRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Validasi environment variable
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET belum diatur");
}

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI belum diatur");
}

// Route utama
app.get("/", (req, res) => {
  res.json({
    message: "Entertainment Hub Backend berhasil berjalan!",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/contents", contentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/favorites", favoriteRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");

    // Vercel menggunakan serverless function
    if (!process.env.VERCEL) {
      const PORT = process.env.PORT || 5000;

      app.listen(PORT, () => {
        console.log(`Server berjalan di port ${PORT}`);
      });
    }
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

export default app;
