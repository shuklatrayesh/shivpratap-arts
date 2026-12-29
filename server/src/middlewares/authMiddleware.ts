import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authenticateAdmin(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const authorizationHeader = req.headers.authorization;

        if (!authorizationHeader) {
            return res.status(401).json({
                message: "Unauthorized: Token is required",
            });
        }

        const token = authorizationHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: Invalid token format",
            });
        }

        jwt.verify(
            token,
            process.env.JWT_SECRET as string
        );

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Unauthorized: Invalid or expired token",
        });
    }
}