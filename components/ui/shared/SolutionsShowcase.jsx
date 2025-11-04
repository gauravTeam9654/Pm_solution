import React from "react";

const SolutionsShowcase = ({
  title = "Innovative Financial Solutions for Tomorrow",
  subtitle = "With our forward-thinking IT solutions, stay ahead in the competitive financial landscape. Dive into our suite of IT financial products crafted to drive efficiency, growth, and unparalleled success.",
  sectionBackgroundColor = "#fff", // Default background color
  solutions = [
    {
      title: "Financial Process Automation Software",
      description: "Optimizing financial software for precision and speed.",
      features: [
        "Enhance financial data accuracy",
        "Remove manual tasks in bookkeeping and more",
        "Streamline revenue and risk management",
      ],
    },
    {
      title: "Automated Accounting Software",
      description: "Revolutionizing accounting with automated software.",
      features: [
        "Reduce manual accounting tasks",
        "Boost multi-entity bookkeeping accuracy",
        "Streamline financial data reconciliation",
      ],
    },
    {
      title: "Enterprise Accounting Software",
      description:
        "Tailored solutions to meet your complex organizational IT needs.",
      features: [
        "Simplify large-scale accounting processes",
        "Offer comprehensive general ledger capabilities",
        "Ensure automated invoicing and reconciliation",
      ],
    },
    {
      title: "Automated Billing Systems",
      description:
        "Streamline your billing processes with intelligent automation.",
      features: [
        "Automate invoice generation and delivery",
        "Reduce billing errors and disputes",
        "Integrate with existing financial systems",
      ],
    },
    {
      title: "Pricing Software",
      description: "Dynamic pricing solutions for competitive advantage.",
      features: [
        "Real-time market analysis and pricing",
        "Automated pricing rule implementation",
        "Revenue optimization algorithms",
      ],
    },
    {
      title: "Cash Management Systems",
      description: "Comprehensive cash flow management and forecasting.",
      features: [
        "Real-time cash position monitoring",
        "Automated cash flow forecasting",
        "Multi-bank integration capabilities",
      ],
    },
  ],
}) => {
  return (
    <div
      className="min-h-screen lg:p-8 p-4 py-16"
      style={{ backgroundColor: sectionBackgroundColor }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center lg:mb-16 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 gap-4">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className=" lg:p-8 p-4 border-t-4"
              style={{
                borderImage: "linear-gradient(to right, #facc15, #f97316) 1",
                borderTopStyle: "solid",
              }}
            >
              {/* Solution Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">
                {solution.title}
              </h3>

              {/* Solution Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {solution.description}
              </p>

              {/* Features List */}
              <ul className="space-y-3">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SolutionsShowcase;
