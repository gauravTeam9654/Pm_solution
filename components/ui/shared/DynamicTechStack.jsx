"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Code,
  Smartphone,
  Database,
  ShoppingCart,
  Share2,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const DynamicTechStack = ({
  id,
  title,
  description,
  categories = [],
  className = "",
}) => {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const getIcon = (iconName) => {
    const iconMap = {
      Code,
      Smartphone,
      Database,
      ShoppingCart,
      Share2,
      Zap,
    };
    const IconComponent = iconMap[iconName] || Code;
    return <IconComponent className="w-5 h-5 text-gray-600 mr-2" />;
  };

  // Update scroll indicators and progress
  const updateScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      const maxScroll = scrollWidth - clientWidth;

      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < maxScroll - 10);
      setScrollProgress((scrollLeft / maxScroll) * 100);
    }
  };

  // Smooth scroll with easing
  const smoothScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300; // Reduced scroll amount for mobile
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollState();
      container.addEventListener("scroll", updateScrollState);
      return () => container.removeEventListener("scroll", updateScrollState);
    }
  }, [categories]);

  return (
    <section id={id} className={`lg:py-20  py-8  bg-subtle ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-body mb-4">
            {title}
          </h2>
          <div className="text-sm sm:text-base text-muted">{description}</div>
        </div>

        {/* Modern Scrollable Container */}
        <div className="relative group">
          {/* Gradient Overlays for Visual Depth */}
          <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-r from-gray-50 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-8 bg-gradient-to-l from-gray-50 to-transparent z-20 pointer-events-none" />

          {/* Left Arrow with Modern Design */}
          <button
            onClick={() => smoothScroll("left")}
            className={`absolute left-2 top-1/2 transform -translate-y-1/2 z-30 transition-all duration-300 ${
              showLeftArrow
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-4 pointer-events-none"
            } bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-700 rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 group-hover:opacity-100`}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Scrollable Cards Container with Scroll Snapping */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-custom snap-x snap-mandatory pb-6"
            style={{
              scrollBehavior: "smooth",
            }}
          >
            <div className="flex gap-4 sm:gap-6 px-4 sm:px-6">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[260px] sm:w-80 snap-center bg-main border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg hover:border-gray-300 hover:-translate-y-1 transition-all duration-300 group/card"
                >
                  {/* Category Header with Animation */}
                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-semibold text-muted group-hover/card:text-blue-600 transition-colors duration-200">
                      {category.title}
                    </h3>
                  </div>

                  {/* Technologies with Hover Effects */}
                  <div className="flex flex-wrap gap-2">
                    {category.technologies.map((tech, techIndex) => (
                      <div
                        key={techIndex}
                        className="border border-gray-300 px-2 sm:px-3 py-1 sm:py-2 rounded-full font-medium text-xs sm:text-sm text-gray-700 bg-gray-50/50 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 hover:scale-105 transition-all duration-200 cursor-default"
                      >
                        {tech.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow with Modern Design */}
          <button
            onClick={() => smoothScroll("right")}
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 z-30 transition-all duration-300 ${
              showRightArrow
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-4 pointer-events-none"
            } bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-700 rounded-full p-2 sm:p-3 shadow-lg hover:shadow-xl hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 group-hover:opacity-100`}
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Scroll Dots Indicator */}
          {/* <div className="flex justify-center mt-4 space-x-2">
            {categories.map((_, index) => {
              const isActive =
                Math.floor((scrollProgress / 100) * categories.length) ===
                index;
              return (
                <button
                  key={index}
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      const cardWidth = 260 + 16; // Adjusted for mobile card width + gap
                      scrollContainerRef.current.scrollTo({
                        left: index * cardWidth,
                        behavior: "smooth",
                      });
                    }
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-blue-500 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to section ${index + 1}`}
                />
              );
            })}
          </div> */}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-custom {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f1f5f9;
        }

        .scrollbar-custom::-webkit-scrollbar {
          height: 6px;
        }

        .scrollbar-custom::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #2563eb, #7c3aed);
        }

        .snap-x {
          scroll-snap-type: x mandatory;
        }

        .snap-center {
          scroll-snap-align: center;
        }

        @media (max-width: 640px) {
          .scrollbar-custom {
            padding-left: calc((100vw - 260px) / 2);
            padding-right: calc((100vw - 260px) / 2);
          }
        }
      `}</style>
    </section>
  );
};

export default DynamicTechStack;
