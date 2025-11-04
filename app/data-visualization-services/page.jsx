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
import FAQSection from "@/components/ui/FAQSection";

import {
  dataVisualizationServicesData,
  dataVisualizationSuccessData,
  dataVisualizationTechStackData,
} from "@/data/visualizationdata";
const page = () => {
  const dataVisualizationProcesses = [
    {
      title: "Data Preparation",
      description:
        "Clean and organize data to ensure accuracy for visualization.",
    },
    {
      title: "Visualization Design",
      description:
        "Create tailored visual designs to effectively communicate insights.",
    },
    {
      title: "Tool Selection",
      description:
        "Choose optimal visualization tools like Tableau, Power BI, or D3.js.",
    },
    {
      title: "Interactive Development",
      description: "Build interactive dashboards for dynamic data exploration.",
    },
    {
      title: "User Testing",
      description:
        "Test visualizations with users to ensure clarity and usability.",
    },
    {
      title: "Continuous Improvement",
      description:
        "Refine visualizations based on feedback and evolving data needs.",
    },
  ];

  const sectionsData = [
    dataVisualizationServicesData,
    dataVisualizationSuccessData,
    dataVisualizationTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/datavizulation_e9tazs.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Data Visualization Services", onClick: null },
        ]}
        title="Data Visualization Services"
        description="Transform complex data into clear, actionable insights with our cutting-edge data visualization services, designed to empower decision-making."
        ctaText="Start Your Data Visualization Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Data Visualization CTA clicked")}
      />

      {/* <section className="py-20 bg-gradient-to-br from-blue-900/10 to-purple-900/10 relative overflow-hidden">
        <div className="container mx-auto px-4 z-10 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900 tracking-tight">
            Why Data Visualization Matters
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            In today’s data-rich world, effective data visualization simplifies
            complex information, enhances understanding, and drives informed
            decision-making across your organization.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-75"></div>
              <img
                src="https://img.freepik.com/premium-photo/data-visualization-dashboard_135665-8766.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_hybrid&w=740"
                alt="Data Visualization Insights"
                className="w-full h-auto rounded-2xl shadow-2xl relative z-10 transform hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="backdrop-blur-md bg-white/10 p-8 rounded-2xl shadow-xl border border-white/20">
              <ul className="space-y-6">
                {[
                  {
                    title: "Clear Insights",
                    desc: "Simplify complex data into intuitive visual formats.",
                  },
                  {
                    title: "Enhanced Decision-Making",
                    desc: "Enable faster, data-driven decisions with clear visuals.",
                  },
                  {
                    title: "Engaging Presentations",
                    desc: "Communicate insights effectively to stakeholders.",
                  },
                  {
                    title: "Interactive Exploration",
                    desc: "Empower users to explore data through interactive dashboards.",
                  },
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start group transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="text-blue-500 mr-4 text-2xl group-hover:scale-110 transition-transform duration-300">
                      ✔
                    </span>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 group-hover:text-gray-800">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-lg font-medium shadow-md hover:shadow-xl"
                onClick={() => console.log("Learn More clicked")}
              >
                Learn More About Our Process
              </button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      </section> */}

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...dataVisualizationServicesData} />
            <DynamicDevelopmentSuccess {...dataVisualizationSuccessData} />
            <MultiPlatformHero
              title="Data Visualization Services"
              description="Transform complex data into clear, interactive visual insights to drive better decision-making and business intelligence."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with data visualization?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Data Visualization CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...dataVisualizationTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="data-visualization-process"
          title="Our Data Visualization Process"
          description="A strategic approach to transforming complex data into clear, impactful visualizations."
          processes={dataVisualizationProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <FAQSection />
      </div>
    </div>
  );
};

export default page;
