
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/authRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection cache
let mongoConnection;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI belum diatur");
  }

  if (!mongoConnection) {
    mongoConnection = mongoose
      .connect(process.env.MONGODB_URI)
      .catch((error) => {
        mongoConnection = null;
        throw error;
      });
  }

  await mongoConnection;
}

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Entertainment Hub Backend berhasil berjalan!",
    status: "OK",
  });
});

// Health check tanpa koneksi database
app.get("/api/health/db", async (req, res) => {
  try {
    await connectDB();

    res.status(200).json({
      server: "running",
      database: "connected",
      message: "MongoDB berhasil terhubung",
    });
  } catch (error) {
    console.error("MongoDB Error:", error);

    res.status(500).json({
      server: "running",
      database: "disconnected",
      error: error.name,
      message: "Gagal menghubungkan MongoDB",
    });
  }
});

// Database middleware untuk endpoint API
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/contents", contentRoutes);

// Not found
app.use((req, res) => {
  res.status(404).json({
    message: "API endpoint tidak ditemukan",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

export default app;