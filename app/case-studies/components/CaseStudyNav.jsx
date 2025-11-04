"use client";
import { caseStudiesData } from "../data/caseStudiesData";
import Link from "next/link";

export default function CaseStudyNav({
  activeSection,
  onSectionClick,
  sections,
  currentSlug,
  availableSections,
}) {
  // Get other case studies for the dropdown/suggestions
  const otherCaseStudies = Object.entries(caseStudiesData)
    .filter(([slug]) => slug !== currentSlug)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Case Study Label */}
      <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
        CASE STUDY
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-2">
        {availableSections.map((item) => {
          const isActive = activeSection === item.key;

          return (
            <button
              key={item.key}
              onClick={() => onSectionClick(item.key)}
              className={`
                w-full text-left px-4 py-3 rounded-lg transition-all duration-300
                ${
                  isActive
                    ? "bg-orange-100 text-orange-600 border-l-4 border-orange-500 shadow-sm"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Progress Indicator */}
      {/* <div className="pt-4">
        <div className="text-xs text-gray-500 mb-2">Reading Progress</div>
        <div className="w-full bg-gray-200 rounded-full h-1">
          <div
            className="bg-orange-500 h-1 rounded-full transition-all duration-300"
            style={{
              width: `${
                ((availableSections.findIndex((s) => s.key === activeSection) +
                  1) /
                  availableSections.length) *
                100
              }%`,
            }}
          ></div>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {availableSections.findIndex((s) => s.key === activeSection) + 1} of{" "}
          {availableSections.length}
        </div>
      </div> */}

      {/* Share Button */}
      {/* <div className="pt-6">
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
            />
          </svg>
          <span>Share</span>
        </button>
      </div> */}

      {/* Other Case Studies */}
      <div className="pt-8 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
          Other Case Studies
        </h3>
        <div className="space-y-3">
          {otherCaseStudies.map(([slug, study]) => (
            <Link
              key={slug}
              href={`/case-studies/${slug}`}
              className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="text-sm font-medium text-gray-900 mb-1">
                {study.title}
              </div>
              <div className="text-xs text-gray-500">{study.category}</div>
              <div className="flex flex-wrap gap-1 mt-2">
                {study.technologies.slice(0, 2).map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
