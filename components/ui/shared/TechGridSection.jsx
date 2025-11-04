import Image from "next/image";

const TechGridSection = ({ title, subtitle, technologies = [] }) => {
  return (
    <section className="bg-white py-12" aria-labelledby="tech-section-title">
      {title && (
        <header className="text-center mb-8">
          <h2
            id="tech-section-title"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-gray-600  lg:text-2xl">{subtitle}</p>
          )}
        </header>
      )}

      <div className="grid md:grid-cols-2   px-4 sm:px-6 lg:px-8">
        {technologies.map((tech, index) => (
          <article
            key={index}
            className="bg-white overflow-hidden relative group "
            itemScope
            itemType="https://schema.org/SoftwareApplication"
          >
            {/* Gradient Overlay for Mobile */}
            {/* <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 to-gray-200/50 group-hover:opacity-0 transition-opacity duration-300 z-10 md:bg-none"></div> */}

            <div className="flex flex-col md:flex-row h-full">
              {/* Image Section */}
              <div className="md:w-1/2 flex items-center justify-center relative border p-4 shadow-sm">
                {tech.imageUrl ? (
                  <Image
                    src={tech.imageUrl}
                    alt={tech.altText || `${tech.name} technology illustration`}
                    width={500}
                    height={320}
                    className="w-full h-96 object-contain"
                    priority={index < 2}
                  />
                ) : (
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500 text-sm">No Image</span>
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-6 flex flex-col justify-center">
                <h3
                  className="text-xl font-semibold text-gray-900"
                  itemProp="name"
                >
                  {tech.name}
                </h3>
                <p className="text-gray-600 mt-2" itemProp="description">
                  {tech.description}
                </p>
                {tech.features && (
                  <ul className="mt-4 space-y-2" itemProp="featureList">
                    {tech.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-500 flex items-center"
                      >
                        <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                {tech.link && (
                  <a
                    href={tech.link}
                    className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    itemProp="url"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TechGridSection;
