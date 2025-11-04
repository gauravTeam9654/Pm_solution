import { Suspense } from "react";
import BlogsContent from "./components/BlogContent";
import BlogsLoading from "./components/BlogsLoading";
import BlogsError from "./components/BlogsError";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

console.log(apiBaseUrl, "--------------------------");
async function fetchBlogs(page = 1, limit = 10, retries = 3) {
  const baseUrl =
    "https://katchintech.com/api/api" || "https://katchintech.com/api/api";
  const url = `${baseUrl}/blogs?page=${page}&limit=${limit}`;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "NextJS-Server/1.0",
        },

        next: {
          revalidate: 60,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Blogs API endpoint not found");
        }
        if (response.status >= 500) {
          throw new Error(`Server error: ${response.status}`);
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Enhanced validation
      if (!data || typeof data !== "object") {
        throw new Error("Invalid response format: not an object");
      }

      if (!data.success) {
        throw new Error(`API error: ${data.message || "Request failed"}`);
      }

      if (!Array.isArray(data.data)) {
        throw new Error("Invalid response format: data is not an array");
      }

      return data;
    } catch (error) {
      console.error(`Fetch attempt ${attempt} failed:`, {
        error: error.message,
        url,
        attempt,
      });

      if (error.name === "AbortError" && attempt < retries) {
        continue;
      }

      if (
        error.message.includes("not found") ||
        error.message.includes("404")
      ) {
        throw error;
      }

      if (attempt === retries) {
        throw error;
      }

      const delay = Math.min(
        1000 * Math.pow(2, attempt) + Math.random() * 1000,
        10000
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

export default async function BlogPage(props) {
  const searchParams = await props.searchParams;

  const page = searchParams?.page ? parseInt(searchParams.page, 10) : 1;
  const limit = searchParams?.limit ? parseInt(searchParams.limit, 10) : 10;

  const validPage = isNaN(page) || page < 1 ? 1 : page;
  const validLimit = isNaN(limit) || limit < 1 || limit > 50 ? 10 : limit;

  try {
    const blogsData = await fetchBlogs(validPage, validLimit);

    return (
      <Suspense fallback={<BlogsLoading />}>
        <BlogsContent initialData={blogsData} />
      </Suspense>
    );
  } catch (error) {
    console.error("Failed to fetch blogs:", {
      message: error.message,
      page: validPage,
      limit: validLimit,
    });

    return <BlogsError error={error} />;
  }
}

export const metadata = {
  title: "Blog - SwiftEx",
  description:
    "Stay informed with our latest articles covering cryptocurrency trends, blockchain technology, DeFi protocols, and market analysis.",
  openGraph: {
    title: "Blog - SwiftEx",
    description: "Latest cryptocurrency and blockchain articles",
  },
};

export const runtime = "nodejs";
