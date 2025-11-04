"use client";

import { useState, useEffect, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import AdminLayout from "../layout";
import BlogEditor from "@/components/ui/TiptapEditor";
import BlogDetailsForm from "@/components/ui/BlogDetailsForm";
import ImageUploader from "@/components/ui/ImageUploader";

// Loading component for Suspense fallback
function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      <p className="ml-4 text-lg text-gray-600">{message}</p>
    </div>
  );
}

// Component that uses useSearchParams - wrapped in Suspense
function WriteBlogContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit"); // Get blog ID from URL params

  // State management
  const [isPreview, setIsPreview] = useState(false);
  const [editorContent, setEditorContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [isBlogLoading, setIsBlogLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [availableCategories, setAvailableCategories] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    author: user?.id || "",
    tags: [],
    categories: [],
    status: "draft",
    featuredImage: "",
    isFeatured: false,
    meta: {
      title: "",
      description: "",
      keywords: [],
    },
  });

  // Initialize edit mode and fetch blog data if editing
  useEffect(() => {
    if (editId) {
      setIsEditMode(true);
      fetchBlogForEdit(editId);
    }
  }, [editId]);

  // Fetch blog data for editing
  const fetchBlogForEdit = async (blogId) => {
    setIsBlogLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await fetch(
        `https://katchintech.com/api/api/blogs/${blogId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Blog post not found");
        }
        if (response.status === 401) {
          throw new Error("Authentication failed. Please log in again.");
        }
        throw new Error(`Failed to fetch blog: ${response.statusText}`);
      }

      const result = await response.json();
      if (result.success && result.data) {
        const blog = result.data;

        // Populate form data with blog data, providing fallbacks for missing data
        setFormData({
          title: blog.title || "",
          content: blog.content || "",
          excerpt: blog.excerpt || "",
          author: blog.author?._id || blog.author || user?.id || "",
          tags: Array.isArray(blog.tags) ? blog.tags : [],
          categories: Array.isArray(blog.categories)
            ? blog.categories.map((cat) =>
                typeof cat === "object" ? cat._id : cat
              )
            : [],
          status: blog.status || "draft",
          featuredImage: blog.featuredImage || "",
          isFeatured: Boolean(blog.isFeatured),
          meta: {
            title: blog.meta?.title || blog.title || "",
            description: blog.meta?.description || blog.excerpt || "",
            keywords: Array.isArray(blog.meta?.keywords)
              ? blog.meta.keywords
              : [],
          },
        });

        // Set editor content
        setEditorContent(blog.content || "");
      } else {
        throw new Error("Invalid blog response format");
      }
    } catch (err) {
      console.error("Error fetching blog for edit:", err);
      setError(`Failed to load blog for editing: ${err.message}`);

      // Redirect to dashboard if blog not found or auth failed
      if (
        err.message.includes("not found") ||
        err.message.includes("Authentication failed")
      ) {
        setTimeout(() => {
          router.push("/admin/dashboard");
        }, 3000);
      }
    } finally {
      setIsBlogLoading(false);
    }
  };

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      setIsCategoriesLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("Authentication token not found");
        }

        const response = await fetch(
          `https://katchintech.com/api/api/categories`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Authentication failed. Please log in again.");
          }
          throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        const { success, data } = await response.json();
        if (success && Array.isArray(data)) {
          setAvailableCategories(data);
        } else {
          throw new Error("Invalid categories response format");
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
        setError(`Failed to load categories: ${err.message}`);
        setAvailableCategories([]);

        // Redirect if auth failed
        if (err.message.includes("Authentication failed")) {
          setTimeout(() => {
            router.push("/admin/login");
          }, 3000);
        }
      } finally {
        setIsCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, [router]);

  // Sync editor content with form data
  useEffect(() => {
    setFormData((prev) => ({ ...prev, content: editorContent }));
  }, [editorContent]);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (error || successMessage) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccessMessage("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, successMessage]);

  // Form handling functions
  const handleFormDataChange = (newFormData) => {
    setFormData(newFormData);
    setError(null);
  };

  const handleImageUpload = (imageUrl) => {
    setFormData((prev) => ({ ...prev, featuredImage: imageUrl }));
  };

  const validateForm = () => {
    const errors = [];
    if (!formData.title?.trim()) errors.push("Title is required");
    if (formData.title.trim().length < 3)
      errors.push("Title must be at least 3 characters long");
    if (!formData.content || formData.content.length < 50)
      errors.push("Content must be at least 50 characters long");
    if (!formData.excerpt?.trim()) errors.push("Excerpt is required");
    if (formData.excerpt.trim().length < 20)
      errors.push("Excerpt must be at least 20 characters long");
    if (formData.categories.length === 0)
      errors.push("At least one category is required");
    return errors;
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccessMessage("");

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setError(validationErrors.join(". "));
      return;
    }

    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      const blogData = {
        ...formData,
        author: user?.id || formData.author,
        meta: {
          title: formData.meta.title || formData.title,
          description: formData.meta.description || formData.excerpt,
          keywords: formData.meta.keywords,
        },
      };

      const url = isEditMode
        ? `https://katchintech.com/api/api/blogs/${editId}`
        : `https://katchintech.com/api/api/blogs`;

      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(blogData),
      });

      const result = await response.json();
      if (response.ok) {
        const message = isEditMode
          ? "Blog post updated successfully!"
          : "Blog post created successfully!";
        setSuccessMessage(message);

        if (!isEditMode) {
          // Reset form only for new blogs
          setFormData({
            title: "",
            content: "",
            excerpt: "",
            author: user?.id || "",
            tags: [],
            categories: [],
            status: "draft",
            featuredImage: "",
            isFeatured: false,
            meta: { title: "", description: "", keywords: [] },
          });
          setEditorContent("");
        }

        // Redirect to dashboard after successful submission
        setTimeout(() => {
          router.push("/admin/dashboard");
        }, 2000);
      } else {
        if (response.status === 401) {
          throw new Error("Authentication failed. Please log in again.");
        }
        throw new Error(
          result.message ||
            `Failed to ${isEditMode ? "update" : "create"} blog post`
        );
      }
    } catch (err) {
      console.error(
        `Error ${isEditMode ? "updating" : "creating"} blog post:`,
        err
      );
      setError(
        `Error ${isEditMode ? "updating" : "creating"} blog post: ${
          err.message
        }`
      );

      // Redirect if auth failed
      if (err.message.includes("Authentication failed")) {
        setTimeout(() => {
          router.push("/admin/login");
        }, 3000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const togglePreview = () => setIsPreview((prev) => !prev);

  const handleCancel = () => {
    if (
      confirm(
        "Are you sure you want to cancel? Any unsaved changes will be lost."
      )
    ) {
      router.push("/admin/dashboard");
    }
  };

  // Loading state
  if (isCategoriesLoading || isBlogLoading) {
    return (
      <AdminLayout>
        <LoadingSpinner
          message={
            isBlogLoading ? "Loading blog data..." : "Loading categories..."
          }
        />
      </AdminLayout>
    );
  }

  // Render alert messages
  const renderAlerts = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      {error && (
        <div
          className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4"
          role="alert"
        >
          <div className="flex">
            <svg
              className="h-5 w-5 text-red-400 flex-shrink-0"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <p className="ml-3 text-sm text-red-800">{error}</p>
          </div>
        </div>
      )}
      {successMessage && (
        <div
          className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4"
          role="alert"
        >
          <div className="flex">
            <svg
              className="h-5 w-5 text-green-400 flex-shrink-0"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="ml-3 text-sm text-green-800">{successMessage}</p>
          </div>
        </div>
      )}
    </div>
  );

  // Render preview mode
  const renderPreviewMode = () => (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="max-w-4xl mx-auto">
        {formData.featuredImage && (
          <div className="mb-8">
            <img
              src={formData.featuredImage}
              alt={formData.title}
              className="w-full h-64 object-cover rounded-lg shadow-md"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
        )}
        <h1 className="text-4xl font-bold mb-4 text-gray-900 leading-tight">
          {formData.title || "Your Blog Title"}
        </h1>
        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
          <span>By {user?.name || "Author"}</span>
          <span>•</span>
          <span>{new Date().toLocaleDateString()}</span>
          {formData.categories.length > 0 && (
            <>
              <span>•</span>
              <div className="flex gap-2">
                {formData.categories.map((categoryId) => {
                  const category = availableCategories.find(
                    (cat) => cat._id === categoryId
                  );
                  return category ? (
                    <span
                      key={categoryId}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                    >
                      {category.name}
                    </span>
                  ) : null;
                })}
              </div>
            </>
          )}
        </div>
        {formData.excerpt && (
          <div className="bg-gray-50 border-l-4 border-blue-500 p-4 mb-8">
            <p className="text-lg text-gray-700 italic">{formData.excerpt}</p>
          </div>
        )}
        <div className="prose max-w-none">
          <BlogEditor
            content={editorContent}
            onContentChange={setEditorContent}
            isPreview={true}
          />
        </div>
        {formData.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render edit mode
  const renderEditMode = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Featured Image
          </h3>
          <ImageUploader
            initialImage={formData.featuredImage}
            onImageUpload={handleImageUpload}
          />
          <div className="mt-6 pt-6 border-t border-gray-200">
            <BlogDetailsForm
              formData={formData}
              onFormDataChange={handleFormDataChange}
              availableCategories={availableCategories}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              isEditMode={isEditMode}
            />
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Content Editor
            </h3>
            <div className="text-sm text-gray-500">
              {editorContent.length} characters
            </div>
          </div>
          <BlogEditor
            content={editorContent}
            onContentChange={setEditorContent}
            isPreview={false}
          />
        </div>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 shadow-xl">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              {isEditMode ? "Edit Your Story" : "Craft Your Story"}
            </h1>
            <p className="text-lg sm:text-xl max-w-3xl mx-auto opacity-90">
              {isEditMode
                ? "Update your content and refine your message."
                : "Unleash your creativity and share your insights with the world."}
            </p>
          </div>
        </section>

        {(error || successMessage) && renderAlerts()}

        <main className="flex-1">
          <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {isEditMode ? "Edit Blog Post" : "Create New Blog Post"}
                </h2>
                <p className="mt-2 text-gray-600">
                  {isEditMode
                    ? "Make changes to your existing blog post."
                    : "Fill in the details to create your content."}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg bg-gray-500 text-white hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                >
                  Cancel
                </button>
                <button
                  onClick={togglePreview}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    isPreview
                      ? "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500"
                  }`}
                >
                  {isPreview ? "✏️ Edit Mode" : "👁️ Preview Mode"}
                </button>
              </div>
            </div>
            {isPreview ? renderPreviewMode() : renderEditMode()}
          </div>
        </main>
      </div>
    </AdminLayout>
  );
}

// Main component with Suspense boundary
export default function WriteBlog() {
  return (
    <ProtectedRoute>
      <Suspense
        fallback={
          <ProtectedRoute>
            <AdminLayout>
              <LoadingSpinner message="Loading page..." />
            </AdminLayout>
          </ProtectedRoute>
        }
      >
        <WriteBlogContent />
      </Suspense>
    </ProtectedRoute>
  );
}
