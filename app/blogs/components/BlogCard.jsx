"use client";
import Link from "next/link";

export default function BlogCard({ blog }) {
  // Format date safely
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (error) {
      return "Date unavailable";
    }
  };

  const hasValidImage = () => {
    return blog.featuredImage && blog.featuredImage.trim() !== "";
  };

  const getCategories = () => {
    if (blog.categories && Array.isArray(blog.categories)) {
      return blog.categories;
    }
    return [];
  };

  const getTags = () => {
    if (blog.tags && Array.isArray(blog.tags)) {
      return blog.tags;
    }
    return [];
  };

  const primaryCategory = getCategories()[0]?.name || "General";

  const title = blog.title || "Untitled";
  const excerpt = blog.excerpt || "No description available";
  // const author = blog.author || "SwiftEx Team";
  const readTime = blog.readTime || "5 min";
  const slug = blog.slug || "#";

  return (
    <Link href={`/blogs/${slug}`} className="block">
      <article className="bg-white rounded-xl transition-shadow duration-300 overflow-hidden border border-gray-100 group">
        {/* Blog Image or No Image Placeholder */}
        <div className="relative h-48 overflow-hidden">
          {hasValidImage() ? (
            <img
              src={blog.featuredImage}
              alt={title}
              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out w-full h-full"
              loading="lazy"
              onError={(e) => {
                // Hide the image and show the no-image placeholder
                e.target.style.display = "none";
                e.target.parentElement.classList.add("show-placeholder");
              }}
            />
          ) : null}

          {/* No Image Available Placeholder */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center ${
              hasValidImage() ? "hidden" : ""
            }`}
          >
            <div className="text-gray-400 mb-2">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-gray-500 text-sm font-medium">
              No Image Available
            </span>
          </div>

          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-yellow-500 text-white text-sm font-medium rounded-full shadow-sm">
              {primaryCategory}
            </span>
          </div>
        </div>

        {/* Blog Content */}
        <div className="p-4">
          {/* Meta Information */}
          <div className="flex items-center flex-wrap text-sm text-gray-500 mb-3 gap-x-2">
            {/* <span className="font-medium text-gray-600">{author}</span> */}
            <span>•</span>
            <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
            <span>•</span>
            <span>{readTime} read</span>
          </div>

          {/* Title and Excerpt */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Tags */}
          {getTags().length > 0 && (
            <div className="flex flex-wrap gap-2 ">
              {getTags()
                .slice(0, 3)
                .map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="px-2.5 py-1 bg-gray-50 text-gray-700 text-xs font-medium rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              {getTags().length > 3 && (
                <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-xs font-medium rounded-full border border-gray-200">
                  +{getTags().length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </article>

      <style jsx>{`
        .show-placeholder .hidden {
          display: flex !important;
        }
      `}</style>
    </Link>
  );
}
