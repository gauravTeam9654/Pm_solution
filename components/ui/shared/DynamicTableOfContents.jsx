"use client";
import React, { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";

const DynamicTableOfContents = ({
  sections = [],
  title = "Table of Contents",
  ctaText = "Have pressing questions about your project?",
  ctaButtonText = "Get in Touch",
  onCtaClick,
  className = "",
}) => {
  const [activeSection, setActiveSection] = useState("");

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
      setActiveSection(sectionId);
    }
  };

  // Detect which section is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for better detection

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    // Set initial active section
    if (sections.length > 0) {
      setActiveSection(sections[0].id);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const activeIndex = sections.findIndex(
    (section) => section.id === activeSection
  );

  return (
    <div className={` sticky top-8 ${className}`}>
      {/* Navigation Menu */}

      <nav className="p-4 bg-main  shadow-sm rounded-t-2xl ">
        <ul className="space-y-2">
          {sections.map((section, index) => (
            <li key={section.id}>
              <button
                onClick={() => scrollToSection(section.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                  activeSection === section.id
                    ? "bg-yellow-50 text-yellow-700 border-l-4 border-yellow-500 font-medium"
                    : "text-body hover:text-gray-900 hover:bg-yellow-50"
                }`}
              >
                <span>{section.label}</span>
                {section.hasSubmenu && (
                  <ChevronRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      activeSection === section.id
                        ? "rotate-90"
                        : "group-hover:translate-x-1"
                    }`}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Call to Action */}
      {ctaText && (
        <div className="p-6 bg-yellow-500/20 shadow-sm rounded-b-2xl">
          <div className="text-center">
            <p className="text-sm font-medium text-muted mb-2">{ctaText}</p>
            <button
              onClick={onCtaClick}
              className="w-full bg-accent  text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
            >
              {ctaButtonText}
            </button>
          </div>
        </div>
      )}

      {/* Progress Indicator */}
      {/* {sections.length > 0 && (
        <div className="px-6 pb-4">
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div
              className="bg-blue-500 h-1 rounded-full transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / sections.length) * 100}%`,
              }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Section {activeIndex + 1} of {sections.length}
          </p>
        </div>
      )} */}
    </div>
  );
};

export default DynamicTableOfContents;
