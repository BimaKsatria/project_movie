
import { Router } from "express";

import {
  listContents,
  getContent,
  createContent,
  updateContent,
  deleteContent,
} from "../controllers/contentController.js";

import {
  requireAuth,
  requireAdmin,
} from "../middleware/authMiddleware.js";

const router = Router();

// ======================================
// GET - Menampilkan semua konten
// ======================================
router.get("/", listContents);

// ======================================
// GET - Menampilkan detail konten
// ======================================
router.get("/:id", getContent);

// ======================================
// POST - Menambahkan konten baru
// Hanya admin yang bisa menambahkan
// ======================================
router.post("/", requireAuth, requireAdmin, createContent);

// ======================================
// PUT - Mengubah konten
// Hanya admin yang bisa mengubah
// ======================================
router.put("/:id", requireAuth, requireAdmin, updateContent);

// ======================================
// DELETE - Menghapus konten
// Hanya admin yang bisa menghapus
// ======================================
router.delete("/:id", requireAuth, requireAdmin, deleteContent);

export default router;
