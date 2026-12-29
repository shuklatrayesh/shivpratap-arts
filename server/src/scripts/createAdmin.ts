import bcrypt from "bcrypt";
import db from "../config/db";

async function createAdmin() {
    try {
        const username = "admin";
        const password = "admin123";

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            "INSERT INTO admins (username, password) VALUES (?, ?)",
            [username, hashedPassword]
        );

        console.log("Admin created successfully");

        process.exit(0);
    } catch (error) {
        console.log("Failed to create admin:");
        console.log(error);

        process.exit(1);
    }
}

createAdmin();