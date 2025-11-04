"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  aiTechnologyExpertiseData,
  aiTechnologySuccessData,
  aiTechnologyTechStackData,
} from "@/data/aiTechnologydata";

const page = () => {
  const aiTechnologyProcesses = [
    {
      title: "Problem Definition & Feasibility Study",
      description:
        "Identify AI opportunities within your business and assess technical feasibility with data availability analysis.",
    },
    {
      title: "Data Collection & Preprocessing",
      description:
        "Gather, clean, and transform raw data into high-quality datasets suitable for artificial intelligence algorithms.",
    },
    {
      title: "Feature Engineering & Selection",
      description:
        "Extract meaningful features from data and select the most relevant variables for optimal AI model performance.",
    },
    {
      title: "Model Architecture & Training",
      description:
        "Design and train sophisticated AI models using advanced algorithms tailored to your specific use case.",
    },
    {
      title: "Validation & Performance Tuning",
      description:
        "Rigorously test AI models, fine-tune hyperparameters, and ensure robust performance across different scenarios.",
    },
    {
      title: "Production Deployment & Monitoring",
      description:
        "Deploy AI models to production environments with continuous monitoring and automated retraining pipelines.",
    },
  ];

  const sectionsData = [aiTechnologyExpertiseData, aiTechnologyTechStackData];

  return (
    <div className="min-h-screen">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749104257/ml_fxrrqw.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Artificial Intelligence Development", path: null },
        ]}
        title="Artificial Intelligence Development Services"
        description="Unlock the power of data with custom AI solutions. From predictive models to generative AI systems, we build intelligent algorithms that learn and adapt to drive your business forward."
        ctaText="Explore AI Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AI Development CTA clicked")}
      />

      {/* AI Techniques & Applications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
              Advanced AI Capabilities
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Cutting-Edge Artificial Intelligence Techniques
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              We leverage the latest AI algorithms and frameworks to build
              intelligent systems that solve complex business challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 p-8 rounded-2xl text-white transform group-hover:scale-105 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path
                        fillRule="evenodd"
                        d="M4 5a2 2 0 012-2v1a2 2 0 002 2h8a2 2 0 002-2V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Deep Learning</h3>
                  <p className="text-blue-100">
                    Neural networks for complex pattern recognition and feature
                    extraction
                  </p>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 p-8 rounded-2xl text-white transform group-hover:scale-105 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">
                    Supervised Learning
                  </h3>
                  <p className="text-green-100">
                    Classification and regression models trained on labeled
                    datasets
                  </p>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 p-8 rounded-2xl text-white transform group-hover:scale-105 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">
                    Unsupervised Learning
                  </h3>
                  <p className="text-purple-100">
                    Clustering and anomaly detection to discover hidden patterns
                  </p>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 p-8 rounded-2xl text-white transform group-hover:scale-105 transition-all duration-300">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white bg-opacity-10 rounded-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-6">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Generative AI</h3>
                  <p className="text-orange-100">
                    Advanced models for content creation and simulation through
                    interaction
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Use Cases Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-indigo-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Fraud Detection
              </h3>
              <p className="text-gray-600 mb-6">
                Advanced AI anomaly detection models that identify suspicious
                patterns and prevent fraudulent activities in real-time.
              </p>
              <div className="text-sm text-indigo-600 font-semibold">
                Financial Services • E-commerce
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-teal-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Customer Segmentation
              </h3>
              <p className="text-gray-600 mb-6">
                AI clustering algorithms that group customers based on behavior
                patterns for targeted marketing and personalization.
              </p>
              <div className="text-sm text-teal-600 font-semibold">
                Retail • Marketing • SaaS
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-rose-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Demand Forecasting
              </h3>
              <p className="text-gray-600 mb-6">
                AI time series models that predict future demand patterns to
                optimize inventory and supply chain management.
              </p>
              <div className="text-sm text-rose-600 font-semibold">
                Supply Chain • Manufacturing
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-amber-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4z" />
                  <path d="M6 6a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V6z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Image Recognition
              </h3>
              <p className="text-gray-600 mb-6">
                AI computer vision models for automated quality inspection,
                medical imaging analysis, and object detection systems.
              </p>
              <div className="text-sm text-amber-600 font-semibold">
                Healthcare • Manufacturing
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-cyan-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Sentiment Analysis
              </h3>
              <p className="text-gray-600 mb-6">
                AI natural language processing models that analyze customer
                feedback, reviews, and social media sentiment.
              </p>
              <div className="text-sm text-cyan-600 font-semibold">
                Social Media • Customer Service
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-violet-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-violet-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Predictive Maintenance
              </h3>
              <p className="text-gray-600 mb-6">
                AI-driven IoT sensor data analysis to predict equipment failures
                and optimize maintenance schedules, reducing downtime.
              </p>
              <div className="text-sm text-violet-600 font-semibold">
                Industrial IoT • Energy
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Primary Content */}
            <div className="lg:col-span-8">
              <DynamicExpertiseSection {...aiTechnologyExpertiseData} />
              <div className="mt-12">
                <MultiPlatformHero
                  title="Artificial Intelligence Technology"
                  description="Leverage cutting-edge AI technologies to transform your business operations, enhance automation, and unlock innovative solutions."
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <DynamicTableOfContents
                  sections={sectionsData}
                  title="Quick Navigation"
                  ctaText="Ready to leverage artificial intelligence for your business growth?"
                  ctaButtonText="Get AI Consultation"
                  onCtaClick={() => console.log("AI Development CTA clicked")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <DynamicTechStack {...aiTechnologyTechStackData} />
      <IndustriesGrid />
      <DaynmicProcessTimeline
        id="artificial-intelligence-process"
        title="Our Artificial Intelligence Development Methodology"
        description="A data-driven approach to building intelligent systems that learn, adapt, and continuously improve to solve your most complex business challenges."
        processes={aiTechnologyProcesses}
      />
      <BusinessCardsCarousel />
      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
