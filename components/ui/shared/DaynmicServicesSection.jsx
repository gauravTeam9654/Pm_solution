"use client";

const DaynmicServicesSection = ({
  title = "Our IT Services For Digital Financial Management",
  description = "At ValueCoders, we recognize the complexities and challenges of modern financial management. Our tailored IT services for digital financial management are designed to address these pain points, ensuring seamless financial operations for your business.",
  services = [],
  gridCols = { sm: 1, md: 2, lg: 3 },
  bgColor = "bg-white/80",
  cardStyle = "bordered",
  animation = "fade-in",
  learnMoreLinks = [],
}) => {
  const defaultServices = [
    {
      title: "Financial Technology Consulting",
      description:
        "We can guide you with the use of technologies like cloud, AI, ML, big data, and blockchain to:",
      benefits: [
        "Ensure reliability and security of financial systems",
        "Analyze financial data for better decision-making",
        "Streamline transaction traceability",
      ],
    },
    {
      title: "Financial Software Audit and Consulting",
      description:
        "Our services enhance the functionality of financial tools for optimized performance and security.",
      benefits: [
        "Enhance software efficiency",
        "Cut down costs",
        "Boost data security",
      ],
    },
    {
      title: "Financial Software Development Consulting",
      description:
        "We can assist you with tailored IT solutions that align with your unique business needs.",
      benefits: [
        "Customize IT solutions for clients' financial needs",
        "Choose the right tech for development",
        "Integrate with key software and systems",
      ],
    },
  ];

  const servicesToRender = services.length > 0 ? services : defaultServices;

  // Dynamic grid classes based on props
  const gridClasses = `grid grid-cols-${gridCols.sm} md:grid-cols-${gridCols.md} lg:grid-cols-${gridCols.lg} gap-4 lg:gap-8`;

  // Card style variations
  const cardStyles = {
    bordered: {
      class:
        "border-t-4 lg:p-8 p-4 transition-all duration-300 hover:-translate-y-1",
      style: {
        borderImage: "linear-gradient(to right, #facc15, #f97316) 1",
        borderTopStyle: "solid",
      },
    },
    shadow: {
      class:
        "p-8 bg-white rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
      style: {},
    },
    flat: {
      class:
        "p-8 bg-gray-50 rounded-lg transition-all duration-300 hover:bg-gray-100 hover:-translate-y-1",
      style: {},
    },
  };

  // Animation classes
  const animationClasses = {
    "fade-in": "animate-fade-in",
    "slide-up": "animate-slide-up",
    none: "",
  };

  return (
    <section
      className={`lg:px-6 lg:py-16 py-8 px-3 ${bgColor} ${animationClasses[animation]}`}
    >
      <div className="container mx-auto">
        <div className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                {title}
              </h1>
            </div>
            <div className="lg:pt-4">
              <p className="text-gray-600 text-lg leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className={gridClasses}>
          {servicesToRender.map((service, index) => (
            <div
              key={index}
              className={cardStyles[cardStyle].class}
              style={cardStyles[cardStyle].style}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                {service.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700 leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              {/* {learnMoreLinks[index] && (
                <a
                  href={learnMoreLinks[index]}
                  className="text-yellow-600 underline hover:text-yellow-700 transition-colors duration-200"
                >
                  Learn More
                </a>
              )} */}
            </div>
          ))}
        </div>
      </div>

      {/* Custom Tailwind animation keyframes */}
      <style jsx>{`
        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        @keyframes slide-up {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
      `}</style>
    </section>
  );
};

export default DaynmicServicesSection;
