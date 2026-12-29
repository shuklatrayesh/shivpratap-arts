import { apiRequest } from "./client";

export async function loginAdmin(
    username: string,
    password: string
) {
    const response = await apiRequest("/admin/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username,
            password,
        }),
    });

    if (!response.ok) {
        return null;
    }

    return response.json();
}