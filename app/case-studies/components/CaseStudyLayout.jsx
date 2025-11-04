"use client";
import { useState, useEffect, useRef } from "react";
import CaseStudyNav from "./CaseStudyNav";
import CaseStudyContent from "./CaseStudyContent";

export default function CaseStudyLayout({ caseStudy, currentSlug }) {
  const [activeSection, setActiveSection] = useState("synopsis");
  const [isScrolling, setIsScrolling] = useState(false);
  const contentRef = useRef(null);
  const sectionRefs = useRef({});

  // Navigation items in order
  const navigationItems = [
    { key: "synopsis", label: "Project Synopsis" },
    { key: "requirements", label: "Project Requirements" },
    { key: "challenges", label: "Key challenges" },
    { key: "implementation", label: "Solution Implementation" },
    { key: "results", label: "Results" },
  ];

  // Filter only available sections
  const availableSections = navigationItems.filter(
    (item) => caseStudy.sections && caseStudy.sections[item.key]
  );

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      if (isScrolling) return; // Don't update during programmatic scrolling

      const scrollPosition = window.scrollY + 200; // Offset for better UX

      // Find which section is currently in view
      let currentSection = availableSections[0]?.key || "synopsis";

      availableSections.forEach((section) => {
        const element = sectionRefs.current[section.key];
        if (element) {
          const { offsetTop } = element;
          if (scrollPosition >= offsetTop) {
            currentSection = section.key;
          }
        }
      });

      if (currentSection !== activeSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection, availableSections, isScrolling]);

  // Handle manual navigation clicks
  const handleSectionClick = (sectionKey) => {
    setIsScrolling(true);
    setActiveSection(sectionKey);

    const element = sectionRefs.current[sectionKey];
    if (element) {
      const headerOffset = 100; // Adjust based on your header height
      const elementPosition = element.offsetTop - headerOffset;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });

      // Reset scrolling flag after animation completes
      setTimeout(() => {
        setIsScrolling(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20 pt-32">
        <div className="mx-auto container px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {caseStudy.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            {caseStudy.heroDescription}
          </p>
          <div className="flex items-center justify-center flex-wrap gap-4 space-x-4">
            <span className="text-lg font-medium">Technology Used:</span>
            {caseStudy.technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="lg:sticky lg:top-8">
              <CaseStudyNav
                activeSection={activeSection}
                onSectionClick={handleSectionClick}
                sections={caseStudy.sections}
                currentSlug={currentSlug}
                availableSections={availableSections}
              />
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4" ref={contentRef}>
            <CaseStudyContent
              activeSection={activeSection}
              sections={caseStudy.sections}
              caseStudy={caseStudy}
              sectionRefs={sectionRefs}
              availableSections={availableSections}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
