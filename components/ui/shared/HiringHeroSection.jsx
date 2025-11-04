const HiringHeroSection = ({
  title,
  subtitle,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  imageSrc,
  imageAlt,
  stats = [],
  features = [],
}) => {
  return (
    <section className="bg-gradient-primary text-white py-16 ">
      {/* Simple background decoration */}
      {/* <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-purple-400 rounded-full blur-lg"></div>
      </div> */}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                {title || "Scale Your Team Instantly"}
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                {subtitle ||
                  "Get skilled developers and technical experts ready to integrate with your team"}
              </p>
              <p className="text-lg text-blue-200 max-w-lg">
                {description ||
                  "We provide pre-vetted professionals who seamlessly blend with your existing team culture and processes. Scale up or down based on your project needs."}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={primaryButtonLink || "#contact"}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200"
              >
                {primaryButtonText || "Get Started Today"}
              </a>
              <a
                href={secondaryButtonLink || "#services"}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-200"
              >
                {secondaryButtonText || "View Services"}
              </a>
            </div>

            {/* Stats */}
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {stat.number}
                    </div>
                    <div className="text-sm text-blue-200 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <img
              src={
                imageSrc ||
                "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
              }
              alt={imageAlt || "Professional team working together"}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />

            {/* Simple overlay card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    Quick Integration
                  </div>
                  <div className="text-sm text-gray-600">Start in 48 hours</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        {features && features.length > 0 && (
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold mb-8">
              Why Choose Our Team Augmentation
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm p-6 rounded-xl"
                >
                  <h4 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-blue-100">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HiringHeroSection;
