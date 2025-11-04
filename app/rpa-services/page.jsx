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
import {
  rpaDevelopmentExpertiseData,
  rpaDevelopmentSuccessData,
} from "@/data/rpadata";

const page = () => {
  const rpaDevelopmentProcesses = [
    {
      title: "Process Assessment",
      description:
        "Identify and evaluate repetitive, rule-based tasks suitable for automation.",
    },
    {
      title: "Tool Selection",
      description:
        "Choose the best-fit RPA tools and frameworks based on the process and business requirements.",
    },
    {
      title: "Bot Design & Development",
      description:
        "Create intelligent bots with workflow logic, data handling, and rule-based automation.",
    },
    {
      title: "Testing & Validation",
      description:
        "Perform rigorous testing in real-world scenarios to ensure accuracy and efficiency.",
    },
    {
      title: "Deployment & Monitoring",
      description:
        "Deploy bots in the production environment and monitor performance in real time.",
    },
    {
      title: "Maintenance & Optimization",
      description:
        "Provide ongoing support to update bots, handle exceptions, and improve efficiency.",
    },
  ];

  const sectionsData = [rpaDevelopmentExpertiseData, rpaDevelopmentSuccessData];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113279/rpadev_hw6fbc.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "RPA Development", path: null },
        ]}
        title="Streamline with RPA Development"
        description="Automate repetitive tasks, reduce costs, and improve accuracy. Our RPA development services deliver intelligent automation solutions tailored to your business workflows."
        ctaText="Automate Your Process"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("RPA Development CTA clicked")}
      />

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...rpaDevelopmentExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...rpaDevelopmentSuccessData} />

            <MultiPlatformHero
              title="RPA Implementation Services"
              description="Automate repetitive, rule-based processes with scalable RPA solutions that boost efficiency, reduce errors, and lower operational costs."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with RPA?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("RPA Development CTA clicked")}
            />
          </div>
        </div>

        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="rpa-development-process"
          title="Our RPA Development Process"
          description="Step-by-step approach to implementing intelligent automation in your business."
          processes={rpaDevelopmentProcesses}
        />
        <BusinessCardsCarousel />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
