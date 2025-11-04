"use client";
import { useState, useEffect, useRef } from "react";
import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  ArrowRight,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Download,
} from "lucide-react";

import { caseStudiesData } from "@/app/case-studies/data/caseStudiesData";

// Additional gallery images
const galleryImages = [
  {
    id: 1,
    src: "/casestudies/1.webp",
    title: "Analytics Dashboard",
    description:
      "Real-time analytics and reporting dashboard with advanced visualization",
  },
  {
    id: 2,
    src: "/casestudies/2.webp",
    title: "Team Collaboration",
    description: "Modern workspace solutions for enhanced team productivity",
  },
  {
    id: 3,
    src: "/casestudies/3.webp",
    title: "Cloud Infrastructure",
    description:
      "Scalable cloud architecture powering next-generation applications",
  },
  {
    id: 4,
    src: "/casestudies/4.webp",
    title: "Business Strategy",
    description: "Strategic planning and execution for sustainable growth",
  },
  {
    id: 5,
    src: "/casestudies/5.webp",
    title: "Innovation Hub",
    description: "Cutting-edge technology solutions and innovation center",
  },
  {
    id: 6,
    src: "/casestudies/6.webp",
    title: "Data Science",
    description: "Advanced data analytics and machine learning implementations",
  },
];

const SuccessStoriesSection = () => {
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredGalleryItem, setHoveredGalleryItem] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0); // State for window width

  const scrollContainerRef = useRef(null);
  const galleryScrollRef = useRef(null);
  const imageRef = useRef(null);

  const stories = Object.entries(caseStudiesData).map(([slug, study]) => ({
    title: study.title,
    description: study.heroDescription,
    imageUrl: study.heroImage,
    cta: "Explore",
    ctaLink: `/case-studies/${slug}`,
    results:
      study.sections.results?.metrics?.[0] ||
      study.sections.synopsis.keyFeatures[0].title,
  }));

  const mainStory = stories[0];
  const otherStories = stories.slice(1);

  // Update windowWidth on mount and resize
  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // Handle modal history state
  useEffect(() => {
    if (selectedImage) {
      // Push a new history state when modal opens
      window.history.pushState({ modalOpen: true }, "");
    }

    const handlePopState = (e) => {
      if (selectedImage) {
        // Close modal instead of navigating back
        setSelectedImage(null);
        // Prevent default back navigation
        e.preventDefault();
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [selectedImage]);

  useEffect(() => {
    if (selectedImage) {
      setZoomLevel(1);
      setImagePosition({ x: 0, y: 0 });
      setIsFullscreen(false);
    }
  }, [selectedImage]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!selectedImage) return;

      switch (e.key) {
        case "Escape":
          setSelectedImage(null);
          break;
        case "+":
        case "=":
          handleZoom("in");
          break;
        case "-":
          handleZoom("out");
          break;
        case "0":
          resetZoom();
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [selectedImage, zoomLevel]);

  useEffect(() => {
    if (!isAutoPlay || !scrollContainerRef.current) return;

    const interval = setInterval(() => {
      const container = scrollContainerRef.current;
      const cardWidth =
        windowWidth < 640 ? 280 : windowWidth < 1024 ? 320 : 350;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (scrollPosition >= maxScroll) {
        container.scrollTo({ left: 0, behavior: "smooth" });
        setScrollPosition(0);
      } else {
        const newPosition = scrollPosition + cardWidth;
        container.scrollTo({ left: newPosition, behavior: "smooth" });
        setScrollPosition(newPosition);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, scrollPosition, windowWidth]);

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = windowWidth < 640 ? 280 : windowWidth < 1024 ? 320 : 350;
    const currentScroll = container.scrollLeft;
    const newScroll =
      direction === "left"
        ? Math.max(0, currentScroll - cardWidth)
        : Math.min(
            container.scrollWidth - container.clientWidth,
            currentScroll + cardWidth
          );

    container.scrollTo({ left: newScroll, behavior: "smooth" });
    setScrollPosition(newScroll);
  };

  const handleGalleryScroll = (direction) => {
    const container = galleryScrollRef.current;
    if (!container) return;

    const scrollAmount = windowWidth < 640 ? 200 : 300;
    const currentScroll = container.scrollLeft;
    const newScroll =
      direction === "left"
        ? Math.max(0, currentScroll - scrollAmount)
        : Math.min(
            container.scrollWidth - container.clientWidth,
            currentScroll + scrollAmount
          );

    container.scrollTo({ left: newScroll, behavior: "smooth" });
  };

  const handleZoom = (direction) => {
    const zoomFactor = 0.2;
    const newZoom =
      direction === "in"
        ? Math.min(zoomLevel + zoomFactor, 3)
        : Math.max(zoomLevel - zoomFactor, 0.5);

    setZoomLevel(newZoom);

    if (newZoom < zoomLevel && newZoom === 1) {
      setImagePosition({ x: 0, y: 0 });
    }
  };

  const resetZoom = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const downloadImage = () => {
    if (!selectedImage) return;

    const link = document.createElement("a");
    link.href = selectedImage.src;
    link.download = `${selectedImage.title.replace(/\s+/g, "_")}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleMouseDown = (e) => {
    if (zoomLevel <= 1) return;

    setIsDragging(true);
    setDragStart({
      x: e.clientX - imagePosition.x,
      y: e.clientY - imagePosition.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || zoomLevel <= 1) return;

    setImagePosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const StoryCard = ({ story, index, isMain = false }) => (
    <div
      className={`relative group cursor-pointer overflow-hidden transition-all duration-500 ${
        isMain
          ? "rounded-2xl sm:rounded-3xl h-[400px] sm:h-[500px] lg:h-[600px]"
          : "rounded-xl sm:rounded-2xl h-[300px] sm:h-[400px] lg:h-[450px] flex-shrink-0 w-72 sm:w-80 lg:w-[350px]"
      }`}
      onMouseEnter={() => setHoveredCard(isMain ? "main" : index)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {hoveredCard === (isMain ? "main" : index) && (
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 lg:p-8 z-20 animate-in fade-in duration-300">
          <div className="bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl border border-white/20 transform translate-y-0 transition-transform duration-300">
            <h3
              className={`font-light text-slate-800 mb-2 sm:mb-3 lg:mb-4 tracking-tight leading-tight ${
                isMain
                  ? "text-xl sm:text-2xl lg:text-3xl"
                  : "text-lg sm:text-xl lg:text-2xl"
              }`}
            >
              {story.title}
            </h3>

            <p
              className={`text-slate-600 leading-relaxed mb-4 sm:mb-6 font-light ${
                isMain
                  ? "text-sm sm:text-base lg:text-lg"
                  : "text-xs sm:text-sm lg:text-base"
              } line-clamp-3`}
            >
              {story.description}
            </p>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => window.open(story.ctaLink, "_blank")}
                className={`inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 lg:px-8 lg:py-3 rounded-full bg-slate-800 text-white font-medium hover:bg-slate-700 transition-all duration-300 group/btn shadow-lg hover:shadow-xl ${
                  isMain ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                }`}
              >
                {story.cta}
                <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
              </button>

              <button
                onClick={() => window.open(story.ctaLink, "_blank")}
                className="p-2 sm:p-3 rounded-full bg-white/80 text-slate-700 hover:bg-white hover:text-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                aria-label="Open in new tab"
              >
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6">
        <div
          className={`text-white font-bold tracking-tight transition-opacity duration-300 ${
            hoveredCard === (isMain ? "main" : index)
              ? "opacity-0"
              : "opacity-90"
          } ${
            isMain
              ? "text-lg sm:text-xl lg:text-2xl"
              : "text-base sm:text-lg lg:text-xl"
          }`}
        >
          {story.title}
        </div>
      </div>
    </div>
  );

  const GalleryItem = ({ image, index }) => (
    <div
      className={`relative group cursor-pointer overflow-hidden rounded-lg sm:rounded-xl flex-shrink-0 transition-all duration-500 hover:scale-105 ${
        windowWidth < 640 ? "w-60 h-40" : "w-72 h-48"
      }`}
      onMouseEnter={() => setHoveredGalleryItem(index)}
      onMouseLeave={() => setHoveredGalleryItem(null)}
      onClick={() => setSelectedImage(image)}
    >
      <img
        src={image.src}
        alt={image.title}
        className="w-full h-full object-cover transition-transform duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 sm:p-3 shadow-lg">
          <ZoomIn className="w-4 h-4 sm:w-6 sm:h-6 text-slate-800" />
        </div>
      </div>
    </div>
  );

  const ImageModal = ({ image, onClose }) => (
    <div
      className={`fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 ${
        isFullscreen ? "p-0" : ""
      }`}
    >
      <div
        className={`relative w-full h-full max-w-7xl ${
          isFullscreen ? "max-w-none" : ""
        }`}
      >
        {/* Top Controls */}
        <div
          className={`absolute top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 z-10 flex justify-between items-center ${
            isFullscreen ? "top-4 left-4 right-4" : ""
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3 bg-black/50 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
            <button
              onClick={() => handleZoom("out")}
              disabled={zoomLevel <= 0.5}
              className="text-white hover:text-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Zoom Out (-)"
            >
              <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <span className="text-white text-xs sm:text-sm font-medium min-w-12 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>

            <button
              onClick={() => handleZoom("in")}
              disabled={zoomLevel >= 3}
              className="text-white hover:text-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Zoom In (+)"
            >
              <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="w-px h-4 bg-white/30" />

            <button
              onClick={resetZoom}
              className="text-white hover:text-gray-300 transition-colors duration-200"
              title="Reset Zoom (0)"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-black/50 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2">
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-gray-300 transition-colors duration-200"
              title="Toggle Fullscreen (F)"
            >
              <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={downloadImage}
              className="text-white hover:text-gray-300 transition-colors duration-200"
              title="Download Image"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors duration-200"
              title="Close (Esc)"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Image Container */}
        <div
          className={`relative w-full h-full overflow-hidden ${
            isFullscreen ? "rounded-none" : "rounded-lg sm:rounded-2xl"
          } ${zoomLevel > 1 ? "cursor-grab" : "cursor-default"} ${
            isDragging ? "cursor-grabbing" : ""
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            ref={imageRef}
            src={image.src}
            alt={image.title}
            className="w-full h-full object-contain transition-transform duration-200 select-none"
            style={{
              transform: `scale(${zoomLevel}) translate(${
                imagePosition.x / zoomLevel
              }px, ${imagePosition.y / zoomLevel}px)`,
              transformOrigin: "center center",
            }}
            draggable={false}
          />
        </div>

        {/* Zoom Instructions */}
        {zoomLevel > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2 text-white text-xs sm:text-sm">
            Drag to pan • Scroll to zoom
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 PX-2 sm:px-4 py-8 sm:py-12 lg:py-20">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16 text-center px-2">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light text-white mb-3 sm:mb-4 lg:mb-6 tracking-tight">
            Success Stories
          </h2>
          <div className="w-16 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light px-4">
            Transforming businesses through innovative solutions and strategic
            excellence
          </p>
        </div>

        {/* Row 1: Main Success Stories */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          {/* Mobile and Tablet Layout */}
          <div className="block xl:hidden space-y-6 sm:space-y-8">
            <StoryCard story={mainStory} index={0} isMain={true} />
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6 px-2">
                <h3 className="text-lg sm:text-xl font-light text-white tracking-wide">
                  More Success Stories
                </h3>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setIsAutoPlay(!isAutoPlay)}
                    className={`p-2 rounded-full transition-all duration-300 ${
                      isAutoPlay
                        ? "bg-white text-slate-800"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {isAutoPlay ? <Pause size={14} /> : <Play size={14} />}
                  </button>

                  <div className="flex gap-1 sm:gap-2">
                    <button
                      onClick={() => handleScroll("left")}
                      className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      onClick={() => handleScroll("right")}
                      className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div
                ref={scrollContainerRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-2"
              >
                {otherStories.map((story, index) => (
                  <div key={`mobile-${index}`} className="snap-start">
                    <StoryCard story={story} index={index + 1} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden xl:block">
            <div className="mb-6 lg:mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl xl:text-3xl font-light text-white tracking-wide mb-2">
                    Featured Case Studies
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Hover over images to reveal detailed information
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsAutoPlay(!isAutoPlay)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                      isAutoPlay
                        ? "bg-white text-slate-800 border-white/20"
                        : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {isAutoPlay ? <Pause size={16} /> : <Play size={16} />}
                    {isAutoPlay ? "Pause" : "Auto Play"}
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleScroll("left")}
                      className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => handleScroll("right")}
                      className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-10 gap-8">
              <div className="col-span-6">
                <StoryCard story={mainStory} index={0} isMain={true} />
              </div>
              <div className="col-span-4">
                <div className="h-[600px]">
                  <div
                    ref={scrollContainerRef}
                    className="flex gap-4 overflow-x-auto h-full pb-4 scrollbar-hide"
                  >
                    {otherStories.map((story, index) => (
                      <div key={`desktop-${index}`}>
                        <StoryCard story={story} index={index + 1} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="border-t border-white/10 pt-12 sm:pt-16 lg:pt-20">
          <div className="mb-6 sm:mb-8 lg:mb-12 px-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-light text-white tracking-wide mb-2">
                  Bold Ideas. Real Results.
                </h3>
                <p className="text-gray-400 text-sm lg:text-base">
                  Explore how we’ve helped businesses overcome challenges and
                  achieve lasting impact.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleGalleryScroll("left")}
                  className="p-2 sm:p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
                </button>
                <button
                  onClick={() => handleGalleryScroll("right")}
                  className="p-2 sm:p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={galleryScrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide px-2"
          >
            {galleryImages.map((image, index) => (
              <GalleryItem key={image.id} image={image} index={index} />
            ))}
          </div>
        </div> */}

        {/* Keyboard Shortcuts Info */}
        <div className="mt-12 sm:mt-16 lg:mt-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-white/10">
            <ZoomIn className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400 text-xs sm:text-sm">
              Click images to view in detail • Use +/- to zoom • F for
              fullscreen
            </span>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}

      <style jsx>{`
        .scrollbar-hide {
          -webkit-scrollbar: none;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 640px) {
          .container {
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default SuccessStoriesSection;
