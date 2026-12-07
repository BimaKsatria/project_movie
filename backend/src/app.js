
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
app.get("/api/health", (req, res) => {
  res.json({
    server: "running",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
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