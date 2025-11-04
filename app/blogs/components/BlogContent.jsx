// app/blogs/components/BlogsContent.js
"use client";

import { useState, useEffect, useCallback } from "react";
import BlogCard from "./BlogCard";
import Pagination from "./Pagination";
import { useRouter, useSearchParams } from "next/navigation";

export default function BlogsContent({ initialData }) {
  const [blogs, setBlogs] = useState(initialData?.data || []);
  const [pagination, setPagination] = useState(initialData?.pagination || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const router = useRouter();
  const searchParams = useSearchParams();

  const categories = useState(() => {
    if (!blogs.length) return [];

    try {
      const categorySet = new Set();
      blogs.forEach((blog) => {
        if (blog.categories && Array.isArray(blog.categories)) {
          blog.categories.forEach((cat) => {
            if (cat && cat.name) {
              categorySet.add(cat.name);
            }
          });
        }
      });
      return Array.from(categorySet);
    } catch (err) {
      console.warn("Error extracting categories:", err);
      return [];
    }
  })[0];
  const fetchBlogs = useCallback(
    async (page = 1, limit = 10) => {
      setLoading(true);
      setError(null);

      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
        if (!baseUrl) {
          throw new Error("API base URL is not configured");
        }

        const url = `${baseUrl}/blogs?page=${page}&limit=${limit}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
          },
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorText = await response.text().catch(() => "Unknown error");
          throw new Error(
            `Failed to fetch blogs: ${response.status} - ${errorText}`
          );
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.data)) {
          throw new Error("Invalid response format");
        }

        setBlogs(data.data);
        setPagination(data.pagination);

        try {
          const params = new URLSearchParams(searchParams.toString());
          params.set("page", page.toString());
          params.set("limit", limit.toString());
          router.push(`?${params.toString()}`, { scroll: false });
        } catch (urlError) {
          console.warn("Error updating URL:", urlError);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        if (error.name === "AbortError") {
          setError("Request timed out. Please try again.");
        } else if (error.message.includes("fetch")) {
          setError(
            "Network error. Please check your connection and try again."
          );
        } else if (error.message.includes("500")) {
          setError("Server error. Please try again later.");
        } else {
          setError(error.message || "An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    },
    [router, searchParams]
  );
  const handleCategoryChange = useCallback((category) => {
    try {
      setSelectedCategory(category);
    } catch (err) {
      console.warn("Error changing category:", err);
    }
  }, []);

  const filteredBlogs = useState(() => {
    try {
      if (selectedCategory === "all") {
        return blogs;
      }

      return blogs.filter((blog) => {
        if (!blog.categories || !Array.isArray(blog.categories)) {
          return false;
        }
        return blog.categories.some(
          (cat) => cat && cat.name === selectedCategory
        );
      });
    } catch (err) {
      console.warn("Error filtering blogs:", err);
      return blogs;
    }
  })[0];

  useEffect(() => {}, [selectedCategory, blogs]);

  const handlePageChange = useCallback(
    (newPage) => {
      if (!loading && newPage > 0) {
        fetchBlogs(newPage, pagination.limit || 10);
      }
    },
    [fetchBlogs, pagination.limit, loading]
  );
  const handleRetry = useCallback(() => {
    try {
      const currentPage = parseInt(searchParams.get("page")) || 1;
      const currentLimit = parseInt(searchParams.get("limit")) || 10;
      fetchBlogs(currentPage, currentLimit);
    } catch (err) {
      console.warn("Error retrying:", err);
      fetchBlogs(1, 10);
    }
  }, [fetchBlogs, searchParams]);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-slate-700 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32 xl:pt-42">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-200 mb-4">Blog</h1>
            <p className="text-lg text-white leading-relaxed">
              Stay informed with our latest articles covering cryptocurrency
              trends, blockchain technology, DeFi protocols, and market
              analysis.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        {/* {categories.length > 0 && (
          <div className="mb-10">
            <div className="border-b border-slate-200 pb-6">
              <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4">
                Filter by Category
              </h2>
              <div className="flex overflow-x-auto gap-3">
                <button
                  onClick={() => handleCategoryChange("all")}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    selectedCategory === "all"
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                  }`}
                >
                  All Articles
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                      selectedCategory === category
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )} */}

        {error && (
          <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-red-800">
                  Error Loading Blogs
                </h3>
                <p className="text-red-600 mt-1">{error}</p>
              </div>
              <button
                onClick={handleRetry}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Retrying..." : "Retry"}
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-200 rounded-xl h-48 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog Grid */}
        {!loading && !error && (
          <>
            {filteredBlogs.length > 0 ? (
              <div className="space-y-8 mb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredBlogs.map((blog) => (
                    <div key={blog._id || blog.id} className="group">
                      <BlogCard blog={blog} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <div className="text-gray-400 mb-4">
                    <svg
                      className="mx-auto h-12 w-12"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 0a2 2 0 012 2v10a2 2 0 01-2 2zM9 3v4h6V3"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No blogs found
                  </h3>
                  <p className="text-gray-500">
                    {selectedCategory === "all"
                      ? "There are no blog posts available at the moment."
                      : `No blog posts found in the "${selectedCategory}" category.`}
                  </p>
                  {selectedCategory !== "all" && (
                    <button
                      onClick={() => handleCategoryChange("all")}
                      className="mt-4 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors"
                    >
                      View All Posts
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && !loading && (
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                totalItems={pagination.total}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
