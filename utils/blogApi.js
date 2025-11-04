const BASE_URL = "http://localhost:5000/api"


export async function postBlog(blogData) {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            return { success: false, message: "Authentication token not found." };
        }

        const response = await fetch(`${BASE_URL}/blogs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(blogData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            const errorMessage = errorData.message || "Failed to create blog post";
            return { success: false, message: errorMessage };
        }

        const createdBlog = await response.json();
        return { success: true, data: createdBlog, message: "Blog post created successfully!" };

    } catch (error) {
        console.error("Error creating blog post:", error);
        return { success: false, message: "Network error or unexpected issue." };
    }
}


export async function fetchCategories() {
    try {
        const response = await fetch(`${BASE_URL}/categories`);

        const responseData = await response.json();

        if (!response.ok) {
            const errorMessage = responseData.message || "Failed to fetch categories";
            return { success: false, message: errorMessage, status: response.status };
        }
        if (responseData.success === false) {
            return { success: false, message: responseData.message || "Operation failed as per API response." };
        }

        return { success: true, data: responseData.data || [], message: "Categories fetched successfully!" };

    } catch (error) {
        console.error("Error fetching categories:", error);
        return { success: false, message: "Network error or unexpected issue when fetching categories." };
    }
}
