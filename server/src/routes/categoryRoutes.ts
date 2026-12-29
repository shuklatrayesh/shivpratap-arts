import express from "express";

import {
    getCategories,
    createCategory,
    deleteCategory,
    updateCategory,
    getCategoryById,
} from "../controllers/categoryController";

import { authenticateAdmin } from "../middlewares/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", getCategories);

router.get("/:id", getCategoryById);

// Protected admin routes
router.post("/", authenticateAdmin, createCategory);

router.delete("/:id", authenticateAdmin, deleteCategory);

router.put("/:id", authenticateAdmin, updateCategory);

export default router;