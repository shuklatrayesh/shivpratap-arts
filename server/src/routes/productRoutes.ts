import express from "express";

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from "../controllers/productController";

import upload from "../middlewares/upload";
import { authenticateAdmin } from "../middlewares/authMiddleware";

const router = express.Router();

// Public routes
router.get("/", getProducts);

router.get("/:id", getProductById);

// Protected admin routes
router.post(
    "/",
    authenticateAdmin,
    upload.array("images", 10),
    createProduct
);

router.put(
    "/:id",
    authenticateAdmin,
    updateProduct
);

router.delete(
    "/:id",
    authenticateAdmin,
    deleteProduct
);

export default router;