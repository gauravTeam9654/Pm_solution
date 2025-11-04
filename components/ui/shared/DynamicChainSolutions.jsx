import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const DynamicChainSolutions = ({
  title = "Our IT Solutions For Supply Chain Management",
  description = "We offer IT solutions for supply chain management that empower your business with innovative and intelligent supply chains, driving enhanced performance with efficiency.",
  heroImage = "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113584/daynamic_eavgwk.avif",
  sections = [],
}) => {
  // Initialize with first section (index 0) always open
  const [expandedSections, setExpandedSections] = useState({ 0: true });

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const defaultSections = [
    {
      title: "Planning & Optimization",
      description:
        "Streamline your supply chain with AI-driven demand forecasting and real-time digital twin modeling for optimized decision-making and enhanced customer satisfaction.",
      features: [
        "Demand forecasting",
        "AI supported recommendation",
        "Supply chain digital twin",
      ],
    },
    {
      title: "Risk Management",
      description:
        "Proactively identify and mitigate supply chain risks with advanced analytics and real-time monitoring systems.",
      features: [
        "Risk assessment tools",
        "Real-time monitoring",
        "Predictive analytics",
      ],
    },
    {
      title: "Inventory & Warehouse Management",
      description:
        "Optimize inventory levels and warehouse operations with intelligent automation and data-driven insights.",
      features: [
        "Automated inventory tracking",
        "Warehouse optimization",
        "Smart replenishment",
      ],
    },
    {
      title: "Logistics Management",
      description:
        "Enhance logistics operations with route optimization, fleet management, and delivery tracking solutions.",
      features: ["Route optimization", "Fleet management", "Delivery tracking"],
    },
  ];

  const sectionsToRender = sections.length > 0 ? sections : defaultSections;

  return (
    <div className="bg-white min-h-screen">
      <div className="grid lg:grid-cols-2 gap-0 min-h-screen">
        {/* Left Side - Content & Image */}
        <div className="bg-white px-8 lg:px-12 py-12 lg:py-16 flex flex-col">
          {/* Title and Description */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
              {title}
            </h1>
            <p className="text-gray-600 text-base leading-relaxed">
              {description}
            </p>
          </div>

          {/* Image */}
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full">
              <img
                src={heroImage}
                alt="Supply Chain Management"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Side - Dropdown Sections */}
        <div className="bg-gray-50 border-l border-gray-200">
          <div className="bg-white h-full">
            {sectionsToRender.map((section, index) => (
              <div
                key={index}
                className="border-b border-gray-200 last:border-b-0"
              >
                {/* Section Header */}
                <div
                  className="flex items-center justify-between px-8 py-6 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-800">
                    {section.title}
                  </h3>
                  <div className="bg-orange-100 rounded-full p-2">
                    {expandedSections[index] ? (
                      <ChevronUp className="w-4 h-4 text-orange-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-orange-600" />
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedSections[index] && (
                  <div className="px-8 pb-6 bg-gray-50">
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {section.description}
                    </p>

                    {section.features && section.features.length > 0 && (
                      <div className="space-y-2">
                        {section.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center space-x-3"
                          >
                            <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></div>
                            <span className="text-gray-700 text-sm font-medium">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicChainSolutions;
