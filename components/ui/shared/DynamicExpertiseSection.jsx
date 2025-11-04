import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DynamicExpertiseSection = ({
  id = "expertise-section",
  label = "Expertise",
  title = "Our Expertise",
  description = "Explore our specialized services designed to meet your business needs.",
  services = [],
  className = "",
}) => {
  return (
    <section
      id={id}
      className={`lg:py-12 md:py-6 py-4 px-4 md:px-6 ${className}`}
    >
      {/* Header */}
      <div className="mb-12">
        <h2 className="lg:text-5xl md:text-4xl text-3xl font-bold text-body mb-6">
          {title}
        </h2>
        <div className="text-lg text-muted max-w-4xl font-semibold">
          {description}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-main border border-gray-200 rounded-lg p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-2xl font-bold text-body mb-4 border-b-2 border-accent pb-2 inline-block">
              {service.title}
            </h3>
            <p className="text-muted mb-6">{service.description}</p>
            {service.features && (
              <ul className="space-y-4">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <span className="text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
            )}
            {/* {service.link && (
              <div className="mt-6">
                <Link
                  href={service.link}
                  className="text-accent font-semibold underline hover:text-accent-dark transition-colors duration-200 inline-flex items-center"
                >
                  Know More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            )} */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default DynamicExpertiseSection;
