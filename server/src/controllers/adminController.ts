import { Request, Response } from "express";
import db from "../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function loginAdmin(req: Request, res: Response) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required",
            });
        }

        const [rows] = await db.query(
            "SELECT * FROM admins WHERE username = ?",
            [username]
        );

        const admin = (rows as any[])[0];

        if (!admin) {
            return res.status(401).json({
                message: "Invalid username or password",
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid username or password",
            });
        }

        const token = jwt.sign(
            {
                id: admin.id,
                username: admin.username,
            },
            process.env.JWT_SECRET as string,
            {
                expiresIn: "7d",
            }
        );

        res.json({
            message: "Login successful",
            token,
        });

    } catch (error) {
        console.log("Admin login failed:");
        console.log(error);

        res.status(500).json({
            message: "Login failed",
        });
    }
}
