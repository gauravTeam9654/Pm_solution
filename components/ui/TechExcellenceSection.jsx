import { ArrowRight, Code, Layers, Shield } from "lucide-react";

const TechExcellenceSection = () => {
  const features = [
    {
      icon: <Code className="w-6 h-6 text-accent" />,
      title: "Custom Solutions",
      description:
        "Tailored software development to meet your unique business needs",
    },
    {
      icon: <Layers className="w-6 h-6 text-accent" />,
      title: "Scalable Architecture",
      description:
        "Built to grow with your business and handle increasing demands",
    },
    {
      icon: <Shield className="w-6 h-6 text-accent" />,
      title: "Enterprise Security",
      description: "Robust protection for your critical data and applications",
    },
  ];

  return (
    <section className=" px-4 py-6 md:px-8 md:py-12 lg:px-8 lg:py-16 ">
      {/* Header with gradient text */}

      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className=" text-4xl md:text-5xl font-bold mb-4 text-body">
            Experience Excellence
          </h2>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Where cutting-edge technology meets visionary solutions
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Side: Text and Features */}
          <div className="lg:w-1/2 space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold text-body">
              Powering Digital Transformation with Jatchin Tech
            </h3>
            <p className="text-lg text-muted">
              From startups to enterprises, development organizations to
              governments, we deliver exceptional software solutions that drive
              growth and innovation.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className=" bg-subtle p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="p-3 bg-accent-morelight rounded-lg inline-block mb-4">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted text-sm">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button className="group flex items-center gap-2 bg-accent text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition duration-300">
              Start Your Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Side: Image with overlay and effects */}
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-6 -left-6 w-full h-full bg-blue-600  rounded-xl opacity-40"></div>
            <div className="relative overflow-hidden rounded-xl shadow-2xl">
              <img
                src="https://i.pinimg.com/originals/96/19/99/96199963430a92bf5c15349943ec90aa.gif"
                alt="Jatchin Tech Innovation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="font-semibold text-xl">
                    Trusted by industry leaders
                  </p>
                  <p className="text-gray-200">
                    Delivering excellence across sectors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechExcellenceSection;
