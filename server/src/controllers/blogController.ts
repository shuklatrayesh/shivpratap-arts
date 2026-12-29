import { Request, Response } from "express";
import db from "../config/db";

// Get all blogs

export async function getBlogs(req: Request, res: Response) {
    try {
        const [rows] = await db.query(
            "SELECT * FROM blogs ORDER BY created_at DESC"
        );

        res.json(rows);
    } catch (error) {
        console.log("Failed to fetch blogs:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch blogs",
        });
    }
}

// Get blog by ID

export async function getBlogById(req: Request, res: Response) {
    try {
        const blogId = Number(req.params.id);

        const [rows] = await db.query(
            "SELECT * FROM blogs WHERE id = ?",
            [blogId]
        );

        const blog = (rows as any[])[0];

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        res.json(blog);
    } catch (error) {
        console.log("Failed to fetch blog:");
        console.log(error);

        res.status(500).json({
            message: "Failed to fetch blog",
        });
    }
}

// Add new blog

export async function createBlog(req: Request, res: Response) {
    try {
        const {
            title,
            description,
            video_url,
            video_source,
            type,
        } = req.body;

        if (!title || !video_url || !video_source || !type) {
            return res.status(400).json({
                message: "Title, video URL and type are required",
            });
        }

        if (type !== "landscape" && type !== "portrait") {
            return res.status(400).json({
                message: "Type must be landscape or portrait",
            });
        }

        const [result] = await db.query(
            `INSERT INTO blogs
             (title, description, video_url, video_source, type)
             VALUES (?, ?, ?, ?, ?)`,
            [title, description, video_url, video_source, type]
        );

        const blogId = (result as any).insertId;

        res.status(201).json({
            message: "Blog created successfully",
            blogId,
        });
    } catch (error) {
        console.log("Failed to create blog:");
        console.log(error);

        res.status(500).json({
            message: "Failed to create blog",
        });
    }
}

// Update blog

export async function updateBlog(req: Request, res: Response) {
    try {
        const blogId = Number(req.params.id);

        const {
            title,
            description,
            video_url,
            video_source,
            type,
        } = req.body;

        if (!title || !video_url || !video_source || !type) {
            return res.status(400).json({
                message: "Title, video URL and type are required",
            });
        }

        if (type !== "landscape" && type !== "portrait") {
            return res.status(400).json({
                message: "Type must be landscape or portrait",
            });
        }

        await db.query(
            `UPDATE blogs
             SET title = ?,
                 description = ?,
                 video_source = ?,
                 video_url = ?,
                 type = ?
             WHERE id = ?`,
            [title, description, video_source, video_url, type, blogId]
        );

        res.json({
            message: "Blog updated successfully",
            blogId,
        });
    } catch (error) {
        console.log("Failed to update blog:");
        console.log(error);

        res.status(500).json({
            message: "Failed to update blog",
        });
    }
}

// Delete blog

export async function deleteBlog(req: Request, res: Response) {
    try {
        const blogId = Number(req.params.id);

        await db.query(
            "DELETE FROM blogs WHERE id = ?",
            [blogId]
        );

        res.json({
            message: "Blog deleted successfully",
            blogId,
        });
    } catch (error) {
        console.log("Failed to delete blog:");
        console.log(error);

        res.status(500).json({
            message: "Failed to delete blog",
        });
    }
}