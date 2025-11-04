import React, { useState } from "react";
import ImageUploader from "./ImageUploader";

const BlogMetadata = ({
  tags,
  setTags,
  categories,
  setCategories,
  availableCategories,
  status,
  setStatus,
  featuredImage,
  setFeaturedImage,
  isFeatured,
  setIsFeatured,
  meta,
  setMeta,
}) => {
  const [tagInput, setTagInput] = useState("");
  const [metaKeywordInput, setMetaKeywordInput] = useState("");

  const handleTagInput = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
      e.preventDefault();
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleMetaKeywordInput = (e) => {
    if (e.key === "Enter" && metaKeywordInput.trim()) {
      setMeta({
        ...meta,
        keywords: [...meta.keywords, metaKeywordInput.trim()],
      });
      setMetaKeywordInput("");
      e.preventDefault();
    }
  };

  const removeMetaKeyword = (keyword) => {
    setMeta({ ...meta, keywords: meta.keywords.filter((k) => k !== keyword) });
  };

  return (
    <div className="space-y-4 mt-4">
      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Tags</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {tag}
              <button
                onClick={() => removeTag(tag)}
                className="ml-1 text-blue-800 hover:text-blue-900"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type a tag and press Enter..."
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleTagInput}
          className="w-full mt-2 border border-gray-300 outline-none bg-gray-50 p-2 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Categories */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Categories
        </label>
        <select
          multiple
          value={categories}
          onChange={(e) =>
            setCategories(
              Array.from(e.target.selectedOptions, (option) => option.value)
            )
          }
          className="w-full mt-2 border border-gray-300 rounded-lg p-2 bg-white focus:ring-2 focus:ring-blue-500"
        >
          {availableCategories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full mt-2 border border-gray-300 rounded-lg p-2 bg-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      {/* Featured Image */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Featured Image
        </label>
        <ImageUploader
          onUploadSuccess={(image) => setFeaturedImage(image)}
          currentImage={featuredImage?.url}
        />
      </div>

      {/* Featured Post Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label className="ml-2 text-sm font-medium text-gray-700">
          Mark as Featured
        </label>
      </div>

      {/* Meta Information */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Meta Information
        </label>
        <div className="space-y-2 mt-2">
          <input
            type="text"
            placeholder="Meta Title"
            value={meta.title}
            onChange={(e) => setMeta({ ...meta, title: e.target.value })}
            className="w-full border border-gray-300 outline-none bg-gray-50 p-2 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Meta Description"
            value={meta.description}
            onChange={(e) => setMeta({ ...meta, description: e.target.value })}
            className="w-full border border-gray-300 outline-none bg-gray-50 p-3 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
          <div className="flex flex-wrap gap-2">
            {meta.keywords.map((keyword) => (
              <span
                key={keyword}
                className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {keyword}
                <button
                  onClick={() => removeMetaKeyword(keyword)}
                  className="ml-1 text-blue-800 hover:text-blue-900"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <input
            type="text"
            placeholder="Type a meta keyword and press Enter..."
            value={metaKeywordInput}
            onChange={(e) => setMetaKeywordInput(e.target.value)}
            onKeyDown={handleMetaKeywordInput}
            className="w-full border border-gray-300 outline-none bg-gray-50 p-2 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default BlogMetadata;
