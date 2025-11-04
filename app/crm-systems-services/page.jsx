"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import EnquirySection from "@/components/ui/EnquirySection";
import { crmDevelopmentExpertiseData } from "@/data/crmData";

const page = () => {
  // Updated to CRM development processes
  const crmDevelopmentProcesses = [
    {
      title: "Requirement Analysis",
      description:
        "Understand your business needs and define CRM objectives to align with customer engagement goals.",
    },
    {
      title: "Platform Selection",
      description:
        "Choose the optimal CRM platform (e.g., Salesforce, HubSpot, Zoho) based on your business requirements.",
    },
    {
      title: "Customization & Integration",
      description:
        "Tailor the CRM system with custom modules and integrate it with existing tools and workflows.",
    },
    {
      title: "Data Migration & Setup",
      description:
        "Migrate existing customer data into the CRM system securely and configure user access.",
    },
    {
      title: "Testing & Validation",
      description:
        "Conduct thorough testing to ensure functionality, data accuracy, and seamless integrations.",
    },
    {
      title: "Training & Support",
      description:
        "Provide user training and ongoing support to maximize adoption and optimize performance.",
    },
  ];

  // Assuming you have crmDevelopmentSuccessData in your crmData file
  const sectionsData = [
    crmDevelopmentExpertiseData /* crmDevelopmentSuccessData */,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113279/crm_qduz5e.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "CRM Development", path: null },
        ]}
        title="Empower with CRM Development"
        description="Enhance customer relationships, streamline sales, and boost efficiency. Our CRM development services deliver tailored solutions to manage your customer interactions effectively."
        ctaText="Optimize Your CRM"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("CRM Development CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...crmDevelopmentExpertiseData} />

            <MultiPlatformHero
              title="CRM Systems Services"
              description="Implement and optimize CRM solutions to enhance customer relationships, streamline sales processes, and boost retention."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with CRM?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("CRM Development CTA clicked")}
            />
          </div>
        </div>

        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="crm-development-process"
          title="Our CRM Development Process"
          description="Step-by-step approach to implementing a powerful CRM system for your business."
          processes={crmDevelopmentProcesses}
        />
        <BusinessCardsCarousel />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
