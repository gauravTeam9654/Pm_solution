import React from "react";

const DaynmicProcessTimeline = ({
  id,
  title,
  description,
  processes = [],
  className = "",
}) => {
  return (
    <section
      id={id}
      className={`py-16 px-4 sm:px-6 lg:px-8 bg-white ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Desktop Layout */}
          <div className="hidden lg:block">
            {/* Process Cards with Connection Lines */}
            <div className="grid grid-cols-6 gap-6 relative">
              {processes.map((process, index) => (
                <div key={index} className="text-center relative process-step">
                  {/* Circle Icon */}
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mx-auto border  -mb-4 relative z-20">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  </div>

                  {/* Card */}

                  <div className="border border-gray-50 py-6 px-2 rounded-3xl">
                    <div className="bg-yellow-50 rounded-lg p-4 mb-4 ">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {process.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {process.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden space-y-8">
            {processes.map((process, index) => (
              <div key={index} className="flex items-start">
                {/* Timeline Line */}
                <div className="flex flex-col items-center mr-4">
                  <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  {index < processes.length - 1 && (
                    <div className="w-0.5 h-16 bg-orange-200 mt-4"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <div className="bg-orange-50 rounded-lg p-4 mb-3">
                    <h3 className="font-semibold text-gray-900">
                      {process.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {process.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom CSS for connection lines using dash-shape.png */}
      <style jsx>{`
        .process-step:not(:last-child)::after {
        content: "";
    z-index: 1;
    background-image: url(https://www.valuecoders.com/wp-content/themes/valuecoders/v6.0/images/dash-shape.png);
      background-position: 98%;
    background-repeat: repeat-x;
    background-size: contain;
    width: 118%;
    height: 62px;
    position: absolute;
    top: -28px;
    right: -65%;
}
        }

        .process-step::before {
          content: "";
          position: absolute;
          top: 18px;
          left: 50%;
          transform: translateX(-50%);
          width: 80%px;
          height: 6px;
          background-color: #fb923c;
          border-radius: 50%;
          z-index: 15;
        }

        @media (max-width: 1023px) {
          .process-step::after,
          .process-step::before {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default DaynmicProcessTimeline;
