const TechComparisonSection = ({
  title,
  subtitle,
  beforeTitle = "Before",
  afterTitle = "With Our Tech",
  comparisons = [],
  primaryColor = "blue",
}) => {
  const colorClasses = {
    blue: "border-blue-500 text-blue-600",
    purple: "border-purple-500 text-purple-600",
    green: "border-green-500 text-green-600",
    orange: "border-orange-500 text-orange-600",
  };

  return (
    <section className="py-20 px-6 bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2  items-start">
          {/* Before Column */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                {beforeTitle}
              </h3>
              <div className="w-20 h-[2px] bg-gradient-to-r from-red-500 to-pink-500 mx-auto "></div>
            </div>
            <div className="space-y-6">
              {comparisons.map((comparison, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden cursor-pointer"
                >
                  {/* Glassmorphism Card */}
                  <div className="backdrop-blur-xl bg-white/5  p-8 border border-white/10 transition-all duration-700 hover:bg-white/10 hover:border-white/20 ">
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>

                    {/* Animated border */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]">
                      <div className="w-full h-full bg-slate-900 "></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center mb-4">
                        <div className="w-2 h-8 bg-gradient-to-b from-red-500 to-pink-500 rounded-full mr-4 group-hover:h-10 transition-all duration-500"></div>
                        <h4 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-500">
                          {comparison.category}
                        </h4>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-lg group-hover:text-gray-200 transition-colors duration-500">
                        {comparison.before}
                      </p>
                    </div>

                    {/* Floating particles effect */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-red-400 rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-ping transition-all duration-500"></div>
                    <div className="absolute bottom-6 left-6 w-1 h-1 bg-pink-400 rounded-full opacity-0 group-hover:opacity-40 group-hover:animate-pulse transition-all duration-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* After Column */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                {afterTitle}
              </h3>
              <div className="w-20 h-[2px] bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
            </div>
            <div className="space-y-6">
              {comparisons.map((comparison, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden cursor-pointer"
                >
                  {/* Glassmorphism Card */}
                  <div className="backdrop-blur-xl bg-white/5  p-8 border border-white/10 transition-all duration-700 hover:bg-white/10 hover:border-white/20 ">
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 "></div>

                    {/* Animated border */}
                    <div className="absolute inset-0  bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]">
                      <div className="w-full h-full bg-slate-900 "></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center mb-4">
                        <div className="w-2 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full mr-4 group-hover:h-10 transition-all duration-500"></div>
                        <h4 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-emerald-400 group-hover:bg-clip-text transition-all duration-500">
                          {comparison.category}
                        </h4>
                      </div>
                      <p className="text-gray-300 leading-relaxed text-lg group-hover:text-gray-200 transition-colors duration-500">
                        {comparison.after}
                      </p>
                    </div>

                    {/* Floating particles effect */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-ping transition-all duration-500"></div>
                    <div className="absolute bottom-6 left-6 w-1 h-1 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-40 group-hover:animate-pulse transition-all duration-700"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechComparisonSection;
