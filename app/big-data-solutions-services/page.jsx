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
  bigDataServicesData,
  bigDataSuccessData,
  bigDataTechStackData,
} from "@/data/bigData";
const page = () => {
  const bigDataProcesses = [
    {
      title: "Data Ingestion",
      description:
        "Collect and aggregate massive datasets from diverse sources efficiently.",
    },
    {
      title: "Data Storage",
      description:
        "Implement scalable storage solutions for structured and unstructured data.",
    },
    {
      title: "Data Processing",
      description:
        "Utilize distributed computing to process large-scale data quickly.",
    },
    {
      title: "Data Analysis",
      description:
        "Apply advanced analytics to extract actionable insights from big data.",
    },
    {
      title: "Data Visualization",
      description:
        "Create dynamic visualizations to communicate complex data insights.",
    },
    {
      title: "Performance Optimization",
      description:
        "Optimize big data pipelines for speed, scalability, and reliability.",
    },
  ];

  const sectionsData = [
    bigDataServicesData,
    bigDataSuccessData,
    bigDataTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/bigdata_dxgbzy.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Big Data Solutions", onClick: null },
        ]}
        title="Big Data Solutions"
        description="Harness the power of big data with our scalable solutions, enabling you to process, analyze, and derive insights from massive datasets."
        ctaText="Start Your Big Data Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Big Data CTA clicked")}
      />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...bigDataServicesData} />
            <DynamicDevelopmentSuccess {...bigDataSuccessData} />
            <MultiPlatformHero
              title="Big Data Services"
              description="Leverage the power of big data to uncover trends, optimize operations, and make data-driven decisions at scale."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with big data solutions?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Big Data CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...bigDataTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="big-data-process"
          title="Our Big Data Process"
          description="A strategic approach to managing and analyzing massive datasets for actionable insights."
          processes={bigDataProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
