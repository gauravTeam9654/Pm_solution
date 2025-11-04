"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function CaseStudyContent({
  activeSection,
  sections,
  caseStudy,
  sectionRefs,
  availableSections,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, [activeSection]);

  const renderSynopsisSection = (section) => (
    <div
      ref={(el) => (sectionRefs.current.synopsis = el)}
      className={`space-y-12 transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-tight">
          {section.title}
        </h1>
        <div className="prose prose-xl max-w-none">
          <p className="text-xl text-gray-700 leading-relaxed mb-6 font-light">
            {section.content}
          </p>
          <p className="text-lg text-gray-600 leading-relaxed font-light">
            {section.description}
          </p>
        </div>
      </div>

      {section.keyFeatures && (
        <div className="space-y-8">
          <h3 className="text-2xl font-light text-gray-900 border-b border-gray-200 pb-4">
            Key Features
          </h3>
          <div className="grid gap-8 md:grid-cols-2">
            {section.keyFeatures.map((feature, index) => (
              <div key={index} className="space-y-3">
                <h4 className="font-medium text-gray-900 text-lg">
                  {feature.title}
                </h4>
                <p className="text-gray-600 leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section.images && section.images.length > 0 && (
        <div className="space-y-8">
          {section.images.map((image, index) => (
            <div key={index} className="w-full">
              <img
                src={image.src}
                alt={image.alt || `Synopsis image ${index + 1}`}
                className="w-full h-auto"
                loading="lazy"
              />
              {(image.caption || image.title) && (
                <div className="mt-4">
                  {image.title && (
                    <h3 className="text-sm font-medium text-gray-900 mb-1">
                      {image.title}
                    </h3>
                  )}
                  {image.caption && (
                    <p className="text-sm text-gray-500 font-light">
                      {image.caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderRequirementsSection = (section) => (
    <div
      ref={(el) => (sectionRefs.current.requirements = el)}
      className={`space-y-12 transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
          {section.title}
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed font-light">
          {section.content}
        </p>
      </div>

      {section.points && (
        <div className="space-y-6">
          {section.points.map((point, index) => (
            <div key={index} className="flex items-start space-x-4 py-2">
              <span className="text-gray-400 font-light text-lg mt-1">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <span className="text-gray-700 leading-relaxed text-lg font-light">
                {point}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderChallengesSection = (section) => (
    <div
      ref={(el) => (sectionRefs.current.challenges = el)}
      className={`space-y-12 transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
          {section.title}
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed font-light">
          {section.content}
        </p>
      </div>

      {section.challenges && (
        <div className="space-y-8">
          {section.challenges.map((challenge, index) => (
            <div key={index} className="border-l-2 border-gray-200 pl-6 py-2">
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Challenge {index + 1}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed font-light">
                {challenge}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderImplementationSection = (section) => (
    <div
      ref={(el) => (sectionRefs.current.implementation = el)}
      className={`space-y-12 transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
          {section.title}
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed font-light">
          {section.content}
        </p>
      </div>

      {section.approach && (
        <div className="space-y-8">
          <h3 className="text-2xl font-light text-gray-900 border-b border-gray-200 pb-4">
            Our Approach
          </h3>
          <div className="space-y-8">
            {section.approach.map((item, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <span className="text-2xl font-light text-gray-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed text-lg font-light">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderResultsSection = (section) => (
    <div
      ref={(el) => (sectionRefs.current.results = el)}
      className={`space-y-12 transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-8">
          {section.title}
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed font-light">
          {section.content}
        </p>
      </div>

      {section.images && section.images.length > 0 && (
        <div className="space-y-8">
          {section.images.map((image, index) => (
            <div key={index} className="w-full">
              <img
                src={image.src}
                alt={image.alt || `Result image ${index + 1}`}
                className="w-full h-auto"
                loading="lazy"
              />
              {(image.caption || image.title) && (
                <div className="mt-4">
                  {image.title && (
                    <h3 className="text-sm font-medium text-gray-900 mb-1">
                      {image.title}
                    </h3>
                  )}
                  {image.caption && (
                    <p className="text-sm text-gray-500 font-light">
                      {image.caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {section.metrics && (
        <div className="space-y-8">
          <h3 className="text-2xl font-light text-gray-900 border-b border-gray-200 pb-4">
            Key Results
          </h3>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {section.metrics.map((metric, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-light text-gray-900">
                  {metric.includes("%") || metric.includes("x")
                    ? metric.split(" ")[0]
                    : metric.split(" ").slice(0, 2).join(" ")}
                </div>
                <p className="text-gray-600 font-light leading-relaxed">
                  {metric.includes("%") || metric.includes("x")
                    ? metric.split(" ").slice(1).join(" ")
                    : metric.split(" ").slice(2).join(" ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Render all sections as a continuous scroll
  return (
    <div className="bg-white min-h-screen py-12 px-6 max-w-4xl mx-auto space-y-24">
      {availableSections.map((sectionConfig) => {
        const section = sections[sectionConfig.key];
        if (!section) return null;

        switch (sectionConfig.key) {
          case "synopsis":
            return <div key="synopsis">{renderSynopsisSection(section)}</div>;
          case "requirements":
            return (
              <div key="requirements">{renderRequirementsSection(section)}</div>
            );
          case "challenges":
            return (
              <div key="challenges">{renderChallengesSection(section)}</div>
            );
          case "implementation":
            return (
              <div key="implementation">
                {renderImplementationSection(section)}
              </div>
            );
          case "results":
            return <div key="results">{renderResultsSection(section)}</div>;
          default:
            return (
              <div key={sectionConfig.key}>
                {renderSynopsisSection(section)}
              </div>
            );
        }
      })}
    </div>
  );
}
