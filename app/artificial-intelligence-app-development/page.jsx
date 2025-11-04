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
  aiDevelopmentExpertiseData,
  aiDevelopmentSuccessData,
  aiDevelopmentTechStackData,
} from "@/data/aiDevelopmentdata";

const page = () => {
  const aiDevelopmentProcesses = [
    {
      title: "AI Strategy & Consultation",
      description:
        "Analyze your business needs and develop a comprehensive AI strategy aligned with your goals.",
    },
    {
      title: "Data Preparation & Analysis",
      description:
        "Clean, structure, and analyze your data to ensure optimal AI model performance.",
    },
    {
      title: "Model Development & Training",
      description:
        "Build and train custom AI models using cutting-edge machine learning algorithms.",
    },
    {
      title: "Integration & Deployment",
      description:
        "Seamlessly integrate AI solutions into your existing systems and deploy for production use.",
    },
    {
      title: "Performance Optimization",
      description:
        "Continuously monitor and optimize AI models for enhanced accuracy and efficiency.",
    },
    {
      title: "Ongoing Support & Evolution",
      description:
        "Provide continuous support and evolve your AI solutions as your business grows.",
    },
  ];

  const sectionsData = [
    aiDevelopmentExpertiseData,
    aiDevelopmentSuccessData,
    aiDevelopmentTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749104257/artfical-intelligence_lzdr8b.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "AI Development Services", path: null },
        ]}
        title="AI Development Services"
        description="Transform your business with cutting-edge AI solutions. From machine learning models to intelligent automation, we build AI that drives growth and innovation."
        ctaText="Start Your AI Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AI Development CTA clicked")}
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful AI Capabilities We Deliver
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intelligent chatbots to predictive analytics, we build AI
              solutions that solve real business challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Natural Language Processing
              </h3>
              <p className="text-gray-700">
                Build intelligent chatbots, sentiment analysis tools, and text
                processing systems that understand human language.
              </p>
            </div>

            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4z" />
                  <path
                    fillRule="evenodd"
                    d="M3 8a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Machine Learning Models
              </h3>
              <p className="text-gray-700">
                Custom ML algorithms for prediction, classification, and pattern
                recognition to drive intelligent decision-making.
              </p>
            </div>

            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4z" />
                  <path d="M6 6a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V6z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Computer Vision
              </h3>
              <p className="text-gray-700">
                Image recognition, object detection, and visual analysis
                solutions for automation and quality control.
              </p>
            </div>

            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Predictive Analytics
              </h3>
              <p className="text-gray-700">
                Forecast trends, predict customer behavior, and anticipate
                market changes with advanced analytics.
              </p>
            </div>

            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Process Automation
              </h3>
              <p className="text-gray-700">
                Intelligent automation solutions that streamline workflows and
                reduce manual intervention.
              </p>
            </div>

            <div className="group hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-xl">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg
                  className="w-8 h-8 text-white"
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
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Recommendation Systems
              </h3>
              <p className="text-gray-700">
                Personalized recommendation engines that boost engagement and
                drive conversions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...aiDevelopmentExpertiseData} />

            <DynamicDevelopmentSuccess {...aiDevelopmentSuccessData} />

            <MultiPlatformHero
              title="Artificial Intelligence App Development"
              description="Build intelligent applications powered by AI to automate processes, enhance user experiences, and deliver data-driven insights."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to harness AI for your business?"
              ctaButtonText="Get AI Consultation"
              onCtaClick={() => console.log("AI Development CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...aiDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="ai-development-process"
          title="Our AI Development Process"
          description="A systematic approach to building intelligent solutions that transform your business operations and drive growth."
          processes={aiDevelopmentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
