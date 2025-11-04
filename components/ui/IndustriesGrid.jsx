"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const defaultIndustries = [
  {
    id: 1,
    name: "Healthcare",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749125959/healthcare1_aka7gu.jpg",
    description: "Advanced healthcare solutions for better patient outcomes",
    gridArea: "healthcare",
    link: "/healthcare-services",
  },
  {
    id: 2,
    name: "Travel & Tourism",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749125947/travel-tourism_gwwa7g.avif",
    description: "Digital solutions for seamless travel experiences",
    gridArea: "travel",
    link: "",
  },
  {
    id: 3,
    name: "Fintech",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749125996/fintechindrustiy_l9isrc.avif",
    description: "Innovative financial technology solutions",
    gridArea: "fintech",
    link: "/finance-services",
  },
  {
    id: 4,
    name: "BFSI",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126016/bFsi_dxbwit.avif",
    description: "Banking and financial services innovation",
    gridArea: "bfsi",
    link: "/finance-services",
  },
  {
    id: 5,
    name: "Automotive",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126014/automobile_frqev0.avif",
    description: "Smart automotive technology solutions",
    gridArea: "automotive",
    link: "/retail-services",
  },
  {
    id: 6,
    name: "Education & eLearning",
    image:
      "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749126033/education-learning_fevcyp.avif",
    description: "Modern learning and education platforms",
    gridArea: "education",
    link: "/education-services",
  },
];

const IndustriesGrid = ({
  title = "Industries We Cater To",
  description = "Partnering with businesses in diverse sectors to unlock new avenues for growth and innovation.",
  industries = defaultIndustries,
  className = "",
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPageTablet = 4;
  const itemsPerPageMobile = 2;

  const tabletPages = [];
  for (let i = 0; i < industries.length; i += itemsPerPageTablet) {
    tabletPages.push(industries.slice(i, i + itemsPerPageTablet));
  }

  const mobilePages = [];
  for (let i = 0; i < industries.length; i += itemsPerPageMobile) {
    mobilePages.push(industries.slice(i, i + itemsPerPageMobile));
  }

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % tabletPages.length);
  };

  const prevPage = () => {
    setCurrentPage(
      (prev) => (prev - 1 + tabletPages.length) % tabletPages.length
    );
  };

  const handleCardClick = (link) => {
    if (link) {
      if (link.startsWith("http")) {
        window.open(link, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = link;
      }
    }
  };

  const IndustryCard = ({ industry, className: cardClassName = "" }) => (
    <div
      className={`relative group cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] ${cardClassName}`}
      style={{ gridArea: industry.gridArea }}
      onClick={() => handleCardClick(industry.link)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick(industry.link);
        }
      }}
      aria-label={`Navigate to ${industry.name} section`}
    >
      <img
        src={industry.image || "https://via.placeholder.com/400x300"}
        alt={`${industry.name} industry image`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 p-4">
          <h3 className="text-lg md:text-xl font-bold mb-2">{industry.name}</h3>
          <p className="text-xs md:text-sm mb-3 px-2 opacity-90 hidden sm:block">
            {industry.description}
          </p>
          <div className="inline-flex items-center justify-center w-8 h-8 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>

        <style jsx>{`
          .snap-x {
            scroll-snap-type: x mandatory;
          }

          .snap-start {
            scroll-snap-align: start;
          }

          .overflow-x-auto::-webkit-scrollbar {
            height: 6px;
          }

          .overflow-x-auto::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
          }

          .overflow-x-auto::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 4px;
          }

          .overflow-x-auto::-webkit-scrollbar-thumb:hover {
            background: #555;
          }

          @media (max-width: 768px) {
            .overflow-x-auto {
              padding-left: 16px;
              padding-right: 16px;
            }
          }
        `}</style>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-white font-semibold text-base md:text-lg">
          {industry.name}
        </h3>
      </div>
    </div>
  );

  return (
    <section
      className={`py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-2xl lg:text-5xl font-bold text-white mb-3">
            {title}
          </h2>
          <p className="text-lg font-semibold text-gray-100 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden lg:grid gap-3 h-[550px]"
            style={{
              gridTemplateColumns: "1fr 1fr 1fr",
              gridTemplateRows: "1fr 1fr 1fr",
              gridTemplateAreas: `
                "healthcare travel travel"
                "healthcare fintech education"
                "automotive bfsi education"
              `,
            }}
          >
            {industries.slice(0, 6).map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>

          <div className="lg:hidden">
            <div className="hidden md:flex lg:hidden justify-end gap-2 mb-4">
              <button
                onClick={prevPage}
                disabled={tabletPages.length <= 1}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-100 hover:bg-gray-100 hover:text-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextPage}
                disabled={tabletPages.length <= 1}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-100 hover:bg-gray-100 hover:text-gray-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="hidden md:grid lg:hidden grid-cols-2 gap-3 h-[400px]">
              {tabletPages[currentPage]?.map((industry) => (
                <IndustryCard key={industry.id} industry={industry} />
              ))}
            </div>

            <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-3 pb-4">
              {industries.slice(0, 6).map((industry) => (
                <IndustryCard
                  key={industry.id}
                  industry={industry}
                  className="snap-start flex-shrink-0 w-[250px] h-[200px]"
                />
              ))}
            </div>
            {tabletPages.length > 1 && (
              <div className="hidden md:flex lg:hidden justify-center gap-2 mt-4">
                {tabletPages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentPage === index
                        ? "bg-white scale-125"
                        : "bg-gray-500 hover:bg-gray-300"
                    }`}
                    aria-label={`Go to page ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesGrid;
