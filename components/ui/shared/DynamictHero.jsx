"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";

const DynamicHero = ({
  backgroundImage = "https://res.cloudinary.com/dwyqvicfz/image/upload/v1748854908/webapp_glapsq.jpg",
  breadcrumb = [
    { text: "Home", path: "/" },
    { text: "Services", path: "/services" },
    { text: "Web Development", path: null },
  ],
  title = "Web Application Development Services",
  description = "From corporate web portals to dynamic customer-facing apps, we build fast, secure, and scalable web applications tailored to your needs. Backed by 6+ years of expertise, we deliver seamless experiences with intuitive UX/UI that drive engagement and growth.",
  ctaText = "Get Free Consultation",
  ctaIcon = true,
  rightSideContent = null,
  showTestimonial = true,
}) => {
  const router = useRouter();
  const [isDesktop, setIsDesktop] = useState(false);

  // Check if device is desktop for background image
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1300);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Handle CTA button click to redirect to /contact-us
  const handleCtaClick = () => {
    router.push("/contact-us");
  };

  // Determine if we should show the right column
  const hasRightContent = rightSideContent || showTestimonial;

  return (
    <div
      className={`
        relative min-h-[50vh]  xl:min-h-screen flex justify-center items-center pt-20 lg:pt-24
        bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
      `}
      style={{
        backgroundImage: isDesktop
          ? `url(${backgroundImage})`
          : "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
        backgroundSize: isDesktop ? "cover" : "auto",
        backgroundPosition: isDesktop ? "center" : "initial",
        backgroundRepeat: isDesktop ? "no-repeat" : "repeat",
      }}
    >
      {/* Dark overlay - only on desktop when image is used */}
      {isDesktop && (
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/60"></div>
      )}

      {/* Content container */}
      <div className="relative z-10 container mx-auto px-4 py-6 sm:py-8 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs sm:text-sm text-gray-200 mb-6 sm:mb-8 lg:mb-10">
          {breadcrumb.map((item, index) => (
            <React.Fragment key={index}>
              {item.path ? (
                <Link
                  href={item.path}
                  className="hover:text-gray-200 cursor-pointer transition-colors duration-200 text-white"
                >
                  {item.text}
                </Link>
              ) : (
                <span className="text-white font-semibold">{item.text}</span>
              )}
              {index < breadcrumb.length - 1 && <span>›</span>}
            </React.Fragment>
          ))}
        </nav>

        <div
          className={`grid grid-cols-1 ${
            hasRightContent ? "lg:grid-cols-[60%_40%]" : ""
          } gap-6 sm:gap-8 items-center`}
        >
          {/* Left Column - Main Content */}
          <div className="space-y-6 sm:space-y-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-accent leading-tight">
              {title}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-white leading-relaxed max-w-full sm:max-w-xl lg:max-w-2xl">
              {description}
            </p>

            <button
              onClick={handleCtaClick}
              className="flex items-center space-x-3 bg-transparent border-2 border-white text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:bg-yellow-400 hover:text-slate-900 hover:border-yellow-400 transition-all duration-300 group text-sm sm:text-base"
              style={{ cursor: "pointer" }}
            >
              <span className="font-semibold">{ctaText}</span>
              {ctaIcon && (
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
              )}
            </button>
          </div>

          {/* Right Column - Conditional Content */}
          {hasRightContent && (
            <div className="flex justify-center lg:justify-end mt-6 sm:mt-8 lg:mt-0">
              {rightSideContent ? (
                rightSideContent
              ) : showTestimonial ? (
                <TestimonialCard />
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DynamicHero;
