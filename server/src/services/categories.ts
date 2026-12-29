import API_BASE_URL from "./api";

export async function getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);

    const categories = await response.json();

    return categories;
}