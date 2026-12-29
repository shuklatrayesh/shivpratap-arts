import express from "express";

import {
    getBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
} from "../controllers/blogController";

import { authenticateAdmin } from "../middlewares/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", getBlogs);

router.get("/:id", getBlogById);

// Protected admin routes
router.post("/", authenticateAdmin, createBlog);

router.put("/:id", authenticateAdmin, updateBlog);

router.delete("/:id", authenticateAdmin, deleteBlog);

export default router;