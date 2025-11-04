"use client";
import { useState, useEffect } from "react";

export default function PinterestStyleGallery() {
  const images = [
    {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749199946/glimps1_ny4iah.webp",
      id: 1,
    },
    {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749199945/gilims4_snprhl.webp",
      id: 2,
    },
    {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749199945/gilims5_ayrn4x.webp",
      id: 3,
    },
    {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749199946/gilims3_qvhez1.webp",
      id: 4,
    },
    {
      src: "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749199945/glimps2_b8mo1o.webp",
      id: 5,
    },
  ];

  // State for column distribution
  const [columns, setColumns] = useState([]);

  // Function to distribute images into columns (Pinterest masonry style)
  const distributeImages = () => {
    const columnCount = window.innerWidth < 768 ? 2 : 3;
    const newColumns = Array.from({ length: columnCount }, () => []);

    // Distribute images to columns by finding the shortest column each time
    images.forEach((image) => {
      const shortestColumnIndex = newColumns
        .map((column, index) => ({
          index,
          height: column.reduce((sum, img) => sum + img.aspectRatio || 0.75, 0),
        }))
        .sort((a, b) => a.height - b.height)[0].index;

      newColumns[shortestColumnIndex].push({
        ...image,
        aspectRatio: Math.random() * 0.5 + 0.5, // Simulate different aspect ratios
      });
    });

    setColumns(newColumns);
  };

  // Initialize and handle resize
  useEffect(() => {
    distributeImages();

    const handleResize = () => {
      distributeImages();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex gap-2 md:gap-4">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="flex-1 flex flex-col gap-2 md:gap-4">
              {column.map((image) => (
                <div key={image.id} className="overflow-hidden rounded-md">
                  <img
                    src={image.src}
                    alt={`Missionary moment ${image.id}`}
                    className="w-full hover:opacity-90 transition-opacity duration-300 grayscale hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
