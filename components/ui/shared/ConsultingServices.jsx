import React from "react";
import { ArrowRight } from "lucide-react";

const ConsultingServices = ({
  title = "Our Product Consulting Services",
  subtitle = "You have a fantastic product idea, and we're here to help you build a strong foundation for its success. We offer personalized services tailored to your specific goals, supporting you at every stage of product development. Our startup consulting firm is dedicated to working with dedicated visionaries like you.",
  services = [],
}) => {
  return (
    <section className="bg-gray-50">
      <div className="container mx-auto md:px-6 px-4  md:py-16  py-8">
        {/* Header Section */}
        <div className="text-center mb-6 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900  mb-4 md:mb-8">
            {title}
          </h1>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200  p-4 md:p-8 hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Service Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-yellow-400">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Know More Link (if provided) */}
              {/* {service.hasKnowMore && (
                <div className="flex items-center justify-end">
                  <button className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 group-hover:translate-x-1 transform transition-transform">
                    Know More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultingServices;
