"use client";
import React, { useState, useRef } from "react";

const ImageUploader = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setUploadedImageUrl("");
      setError("");
    } else {
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an image file first.");
      return;
    }

    setLoading(true);
    setError("");
    setUploadedImageUrl("");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(
        "https://katchintech.com/api/api/blogs/upload-image",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setUploadedImageUrl(result.data.url);
      } else {
        setError(result.message || "Image upload failed. Please try again.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError("Network error or server unreachable. Please try again.");
    } finally {
      setLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleCopyLink = () => {
    if (uploadedImageUrl) {
      navigator.clipboard
        .writeText(uploadedImageUrl)
        .then(() => alert("Image URL copied to clipboard!"))
        .catch((err) => console.error("Failed to copy text: ", err));
    }
  };

  return (
    <div className="font-sans p-5 max-w-2xl mx-auto border border-gray-300 rounded-lg shadow-md bg-white mt-12">
      <h2 className="text-2xl font-bold mb-5 text-gray-800">
        Upload Featured Image
      </h2>

      <input
        type="file"
        ref={fileInputRef}
        accept="image/jpeg, image/png, image/webp"
        onChange={handleFileChange}
        className="block w-full p-2 mb-4 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
      />

      <button
        onClick={handleUpload}
        disabled={!selectedFile || loading}
        className={`w-full px-4 py-2 text-white font-semibold rounded-md transition duration-200 ease-in-out ${
          !selectedFile || loading
            ? "bg-blue-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        }`}
      >
        {loading ? "Uploading..." : "Upload Image"}
      </button>

      {error && (
        <p className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md">
          {error}
        </p>
      )}

      {previewUrl && (
        <div className="mt-5 p-4 border border-dashed border-gray-300 rounded-md bg-gray-50 text-center">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">Preview:</h3>
          <img
            src={previewUrl}
            alt="Image Preview"
            className="max-w-full h-auto rounded-md mt-2 mx-auto"
          />
        </div>
      )}

      {uploadedImageUrl && (
        <div className="mt-5 p-4 border border-green-300 rounded-md bg-green-50">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">
            Uploaded Image Link:
          </h3>
          <p className="break-all bg-gray-100 p-3 rounded-md border border-gray-200 mb-3 text-sm text-gray-800">
            {uploadedImageUrl}
          </p>
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          >
            Copy Link
          </button>
          <div className="mt-4 text-center">
            <img
              src={uploadedImageUrl}
              alt="Uploaded Image"
              className="max-w-full h-auto rounded-md border border-gray-300 mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
