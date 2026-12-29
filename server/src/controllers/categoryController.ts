import { Request, Response } from "express";
import db from "../config/db";

//fetch all categories

export async function getCategories(req: Request, res: Response) {
    try {
        const [rows] = await db.query(
            "SELECT * FROM categories ORDER BY id"
        );

        res.json(rows);
    } catch (error) {
        console.log("Failed to fetch categories:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch categories",
        });
    }
}

//getcategorybyid

export async function getCategoryById(
    req: Request,
    res: Response
) {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                Message: "Invalid category ID",
            });
        }

        const [rows] = await db.query(
            "SELECT * FROM categories WHERE id = ?",
            [categoryId]
        );

        const category = (rows as any[])[0];

        if (!category) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        res.json(category);

    } catch (error) {
        console.log("Failed to fetch category:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch category",
        });
    }
}

//create new categories

export async function createCategory(req: Request, res: Response) {
    try {
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(404).json({
                Message: "Category name is required"
            });
        }
        const trimmedName = name.trim();

        const [existingRows] = await db.query(
            "SELECT id FROM categories WHERE LOWER(name) = LOWER(?)",
            [trimmedName]
        );

        const existingCategory = (existingRows as any[])[0];

        if (existingCategory) {
            return res.status(400).json({
                message: "Category already exists",
            });
        }

        const [result] = await db.query(
            "INSERT INTO categories (name) VALUES (?)",
            [trimmedName]
        );

        const categoryId = (result as any).insertId;

        res.status(201).json({
            message: "Category created successfully",
            categoryId,
        });
    } catch (error) {
        console.log("Failed to create category:");
        console.log(error);

        res.status(500).json({
            message: "Failed to create category",
        });
    }
}

//delete category by id

export async function deleteCategory(req: Request, res: Response) {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        const [categoryRows] = await db.query(
            "SELECT id FROM categories WHERE id = ?",
            [categoryId]
        );

        const category = (categoryRows as any[])[0];

        if (!category) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        await db.query(
            "DELETE FROM product_categories WHERE category_id = ?",
            [categoryId]
        );

        await db.query(
            "DELETE FROM categories WHERE id = ?",
            [categoryId]
        );

        res.json({
            message: "Category deleted successfully",
            categoryId,
        });
    } catch (error) {
        console.log("Failed to delete category:");
        console.log(error);

        res.status(500).json({
            message: "Failed to delete category",
        });
    }
}

//update category by id

export async function updateCategory(req: Request, res: Response) {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID"
            })
        }
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        const trimmedName = name.trim();

        const [existingCategoryRows] = await db.query(
            "SELECT id FROM categories WHERE id = ?",
            [categoryId]
        );

        const existingCategory = (existingCategoryRows as any[])[0];

        if (!existingCategory) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        const [duplicateRows] = await db.query(
            "SELECT id FROM categories WHERE LOWER(name) = LOWER(?) AND id != ?",
            [trimmedName, categoryId]
        );

        const duplicateCategory = (duplicateRows as any[])[0];

        if (duplicateCategory) {
            return res.status(400).json({
                message: "Category already exists",
            });
        }

        const [result] = await db.query(
            "UPDATE categories SET name = ? WHERE id = ?",
            [trimmedName, categoryId]
        );

        res.json({
            message: "Category updated successfully",
            categoryId,
        });
    } catch (error) {
        console.log("Failed to update category:");
        console.log(error);

        res.status(500).json({
            message: "Failed to update category",
        });
    }
}

