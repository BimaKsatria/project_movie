import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Routes
import authRoutes from "./routes/authRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Validasi environment variables
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET belum diatur di .env");
}

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI belum diatur di .env");
}

// Middleware
app.use(cors());
app.use(express.json());


// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Entertainment Hub Backend berhasil berjalan!",
    status: "OK",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/contents", contentRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/favorites", favoriteRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    server: "running",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// Not found handler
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

// Connect MongoDB and start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("================================");
    console.log("MongoDB connected successfully");
    console.log("Database:", mongoose.connection.name);
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    console.log(
      "Collections:",
      collections.map((collection) => collection.name),
    );
    console.log("================================");

    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
}

startServer();
