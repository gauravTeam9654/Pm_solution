"use client";

import React from "react";
import { CheckCircle, Target, Users, Zap, Plus } from "lucide-react";

const DynamicDevelopmentSuccess = ({
  id,
  title,
  description,
  successMetrics = [],
  processes = [],
  className = "",
}) => {
  // Simple icon mapping
  const getIcon = (iconType) => {
    const iconMap = {
      check: CheckCircle,
      target: Target,
      users: Users,
      zap: Zap,
    };
    const IconComponent = iconMap[iconType] || CheckCircle;
    return <IconComponent className="w-5 h-5" />;
  };

  return (
    <section
      id={id}
      className={`lg:py-16 md:py-12 py-6 px-4 sm:px-6 lg:px-8  ${className} bg-main`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Header */}
        <div className=" mb-12">
          <h2 className="md:text-4xl lg:text-5xl text-3xl font-bold text-body mb-4">
            {title}
          </h2>
          <div className="text-lg text-muted font-semibold">
            {typeof description === "string" ? (
              <p>{description}</p>
            ) : (
              description
            )}
          </div>
        </div>

        {/* Simple Success Metrics */}
        {/* {successMetrics.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Our Success Metrics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {successMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 text-center"
                >
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {metric.value}
                  </div>
                  <div className="text-sm font-medium text-gray-700 mb-1">
                    {metric.label}
                  </div>
                  {metric.description && (
                    <div className="text-xs text-gray-500">
                      {metric.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )} */}

        {/* Clean Development Process */}
        {processes.length > 0 && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {processes.map((process, index) => (
                <div
                  key={index}
                  className=" border border-gray-200 rounded-lg p-6"
                >
                  {/* Process Title */}
                  <h4 className="text-lg font-semibold text-body mb-4">
                    {process.title}
                  </h4>

                  {/* Process Features */}
                  {process.features && process.features.length > 0 && (
                    <div className="space-y-3 mb-6">
                      {process.features
                        .slice(0, 2)
                        .map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span className="text-sm text-mutd">{feature}</span>
                          </div>
                        ))}
                    </div>
                  )}

                  {/* See More Button */}
                  {/* <button className="flex items-center text-sm text-muted font-medium hover:text-gray-900 transition-colors">
                    <span>See More</span>
                    <div className="ml-2 w-5 h-5 border border-gray-400 rounded-full flex items-center justify-center">
                      <Plus className="w-3 h-3" />
                    </div>
                  </button> */}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DynamicDevelopmentSuccess;
