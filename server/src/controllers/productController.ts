import { Request, Response } from "express";
import db from "../config/db";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";


// GET all products
// Supports:
// /api/products
// /api/products?category=3
// /api/products?search=shivaji
// /api/products?category=3&search=shivaji
// /api/products?page=1&limit=10

export async function getProducts(req: Request, res: Response) {
    try {
        const categoryId = req.query.category;
        const search = req.query.search;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const offset = (page - 1) * limit;

        if (categoryId && search) {
            const [rows] = await db.query(
                `SELECT DISTINCT products.*
                 FROM products
                 JOIN product_categories
                 ON products.id = product_categories.product_id
                 WHERE product_categories.category_id = ?
                 AND products.name LIKE ?
                 ORDER BY products.id
                 LIMIT ? OFFSET ?`,
                [categoryId, `%${search}%`, limit, offset]
            );

            return res.json(rows);
        }

        if (categoryId) {
            const [rows] = await db.query(
                `SELECT products.*
                 FROM products
                 JOIN product_categories
                 ON products.id = product_categories.product_id
                 WHERE product_categories.category_id = ?
                 ORDER BY products.id
                 LIMIT ? OFFSET ?`,
                [categoryId, limit, offset]
            );

            return res.json(rows);
        }

        if (search) {
            const [rows] = await db.query(
                `SELECT *
                 FROM products
                 WHERE name LIKE ?
                 ORDER BY id
                 LIMIT ? OFFSET ?`,
                [`%${search}%`, limit, offset]
            );

            return res.json(rows);
        }

        const [rows] = await db.query(
            `SELECT *
             FROM products
             ORDER BY id
             LIMIT ? OFFSET ?`,
            [limit, offset]
        );

        res.json(rows);

    } catch (error) {
        console.log("Failed to fetch products:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch products",
        });
    }
}


// GET a specific product

export async function getProductById(req: Request, res: Response) {
    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        const [productRows] = await db.query(
            "SELECT * FROM products WHERE id = ?",
            [productId]
        );

        const product = (productRows as any[])[0];

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        const [categoryRows] = await db.query(
            `SELECT c.name
             FROM categories c
             JOIN product_categories pc
             ON c.id = pc.category_id
             WHERE pc.product_id = ?`,
            [productId]
        );

        const [imageRows] = await db.query(
            `SELECT image_url
             FROM product_images
             WHERE product_id = ?
             ORDER BY image_order`,
            [productId]
        );

        const categories = (categoryRows as any[]).map(
            (category) => category.name
        );

        const images = (imageRows as any[]).map(
            (image) => image.image_url
        );

        res.json({
            ...product,
            categories,
            images,
        });

    } catch (error) {
        console.log("Failed to fetch product:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch product",
        });
    }
}


// CREATE product

export async function createProduct(req: Request, res: Response) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const {
            name,
            description,
            price,
            discount,
            sale,
            available,
            categories,
        } = req.body;

        const files = req.files as Express.Multer.File[];

        // Convert category names received from form-data into an array
        let categoryNames: string[];

        try {
            categoryNames = JSON.parse(categories);
        } catch {
            return res.status(400).json({
                message: "Categories must be a valid array",
            });
        }

        // API validation
        if (
            !name ||
            !price ||
            !Array.isArray(categoryNames) ||
            categoryNames.length === 0 ||
            !files ||
            files.length === 0
        ) {
            return res.status(400).json({
                message: "Invalid product data",
            });
        }

        // Upload images to Cloudinary
        const uploadedImages: string[] = [];

        for (const file of files) {
            const uploadResult = await uploadToCloudinary(file.buffer);

            uploadedImages.push(uploadResult.secure_url);
        }

        // Create product
        const [result] = await connection.query(
            `INSERT INTO products
             (name, description, price, discount, sale, available)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                name,
                description,
                price,
                discount,
                sale,
                available,
            ]
        );

        const productId = (result as any).insertId;

        // Find category IDs using category names and save relationships
        for (const categoryName of categoryNames) {
            const [categoryRows] = await connection.query(
                "SELECT id FROM categories WHERE name = ?",
                [categoryName]
            );

            const category = (categoryRows as any[])[0];

            if (!category) {
                throw new Error(`Category not found: ${categoryName}`);
            }

            await connection.query(
                `INSERT INTO product_categories
                 (product_id, category_id)
                 VALUES (?, ?)`,
                [productId, category.id]
            );
        }

        // Save Cloudinary image URLs
        for (let index = 0; index < uploadedImages.length; index++) {
            await connection.query(
                `INSERT INTO product_images
                 (product_id, image_url, image_order)
                 VALUES (?, ?, ?)`,
                [
                    productId,
                    uploadedImages[index],
                    index + 1,
                ]
            );
        }

        await connection.commit();

        res.status(201).json({
            message: "Product was added successfully",
            productId,
        });

    } catch (error) {
        await connection.rollback();

        console.log("Failed to create product:");
        console.log(error);

        res.status(500).json({
            message: "Failed to create product",
        });

    } finally {
        connection.release();
    }
}


// UPDATE product

export async function updateProduct(req: Request, res: Response) {
    const connection = await db.getConnection();

    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        const [productRows] = await connection.query(
            "SELECT id FROM products WHERE id = ?",
            [productId]
        );

        const product = (productRows as any[])[0];

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        const {
            name,
            description,
            price,
            discount,
            sale,
            available,
            categories,
        } = req.body;

        if (
            !name ||
            !price ||
            !Array.isArray(categories)
        ) {
            return res.status(400).json({
                message: "Invalid product data",
            });
        }

        await connection.beginTransaction();

        // Update basic product information
        await connection.query(
            `UPDATE products
             SET name = ?,
                 description = ?,
                 price = ?,
                 discount = ?,
                 sale = ?,
                 available = ?
             WHERE id = ?`,
            [
                name,
                description,
                price,
                discount,
                sale,
                available,
                productId,
            ]
        );

        // Remove old category relationships
        await connection.query(
            "DELETE FROM product_categories WHERE product_id = ?",
            [productId]
        );

        // Add new category relationships
        for (const categoryId of categories) {
            await connection.query(
                `INSERT INTO product_categories
                 (product_id, category_id)
                 VALUES (?, ?)`,
                [productId, categoryId]
            );
        }

        // Image update handling will be added later

        await connection.commit();

        res.json({
            message: "Product updated successfully",
            productId,
        });

    } catch (error) {
        await connection.rollback();

        console.log("Failed to update product:");
        console.log(error);

        res.status(500).json({
            message: "Failed to update product",
        });

    } finally {
        connection.release();
    }
}


// DELETE product

export async function deleteProduct(req: Request, res: Response) {
    const connection = await db.getConnection();

    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID",
            });
        }

        const [productRows] = await connection.query(
            "SELECT id FROM products WHERE id = ?",
            [productId]
        );

        const product = (productRows as any[])[0];

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        await connection.beginTransaction();

        // Remove category relationships
        await connection.query(
            "DELETE FROM product_categories WHERE product_id = ?",
            [productId]
        );

        // Remove image records
        await connection.query(
            "DELETE FROM product_images WHERE product_id = ?",
            [productId]
        );

        // Remove actual product
        await connection.query(
            "DELETE FROM products WHERE id = ?",
            [productId]
        );

        await connection.commit();

        res.json({
            message: "Product deleted successfully",
            productId,
        });

    } catch (error) {
        await connection.rollback();

        console.log("Failed to delete product:");
        console.log(error);

        res.status(500).json({
            message: "Failed to delete product",
        });

    } finally {
        connection.release();
    }
}