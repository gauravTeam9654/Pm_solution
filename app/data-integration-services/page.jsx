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
  dataIntegrationServicesData,
  dataIntegrationSuccessData,
  dataIntegrationTechStackData,
} from "@/data/dataIntegrationdata";
const page = () => {
  const dataIntegrationProcesses = [
    {
      title: "Data Source Identification",
      description:
        "Identify and catalog all data sources for seamless integration.",
    },
    {
      title: "Data Mapping",
      description:
        "Map data fields across systems to ensure consistency and accuracy.",
    },
    {
      title: "ETL Process Design",
      description:
        "Design Extract, Transform, Load (ETL) processes for efficient data flow.",
    },
    {
      title: "Integration Testing",
      description:
        "Test integrations to ensure data accuracy and system compatibility.",
    },
    {
      title: "Data Quality Assurance",
      description:
        "Implement checks to maintain data integrity and reliability.",
    },
    {
      title: "Continuous Synchronization",
      description:
        "Enable real-time or scheduled data sync for up-to-date systems.",
    },
  ];

  const sectionsData = [
    dataIntegrationServicesData,
    dataIntegrationSuccessData,
    dataIntegrationTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749102255/data-integration_fehxkd.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Data Integration Services", path: null },
        ]}
        title="Data Integration Services"
        description="Streamline your business operations with our comprehensive data integration services, ensuring seamless connectivity and data consistency across platforms."
        ctaText="Start Your Data Integration Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Data Integration CTA clicked")}
      />

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...dataIntegrationServicesData} />

            <DynamicDevelopmentSuccess {...dataIntegrationSuccessData} />

            <MultiPlatformHero
              title="Data Integration Services"
              description="Unlock actionable insights and drive smarter decisions with our end-to-end data Integration solutions tailored to your business goals."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with data integration?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("Data Integration CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...dataIntegrationTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="data-integration-process"
          title="Our Data Integration Process"
          description="A strategic approach to ensuring seamless and efficient data connectivity across systems."
          processes={dataIntegrationProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <FAQSection />
      </div>
    </div>
  );
};

export default page;
