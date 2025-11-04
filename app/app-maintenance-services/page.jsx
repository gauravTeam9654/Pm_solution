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
  appMaintenanceExpertiseData,
  appMaintenanceSuccessData,
  appMaintenanceTechStackData,
} from "@/data/appMaintenance";

const page = () => {
  const appMaintenanceProcesses = [
    {
      title: "Performance Monitoring",
      description:
        "Track app performance and health with advanced tools and analytics.",
    },
    {
      title: "Bug Fixes & Updates",
      description:
        "Resolve issues promptly and implement updates to improve user experience.",
    },
    {
      title: "Security Patching",
      description:
        "Apply timely security patches to protect your app from vulnerabilities.",
    },
    {
      title: "Feature Enhancements",
      description:
        "Introduce new features and enhancements based on user feedback and business goals.",
    },
    {
      title: "Scalability Optimization",
      description:
        "Improve app architecture and infrastructure to handle increasing traffic and usage.",
    },
    {
      title: "24/7 Support & Maintenance",
      description:
        "Ensure uninterrupted service with round-the-clock technical support.",
    },
  ];

  const sectionsData = [
    appMaintenanceExpertiseData,
    appMaintenanceSuccessData,
    appMaintenanceTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/appmaintenance_s6lhju.jpg"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "App Maintenance", onClick: null },
        ]}
        title="Mobile App Maintenance Services"
        description="Keep your app reliable, secure, and up-to-date with our end-to-end maintenance services — from performance monitoring to security patching and feature upgrades."
        ctaText="Get Maintenance Support"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("App Maintenance CTA clicked")}
      />
      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...appMaintenanceExpertiseData} />

            <DynamicDevelopmentSuccess {...appMaintenanceSuccessData} />

            <MultiPlatformHero
              title="App Maintenance Services"
              description="Ensure your mobile applications run smoothly with regular updates, performance optimization, and ongoing support."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with maintenance?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("App Maintenance CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...appMaintenanceTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="app-maintenance-process"
          title="Our App Maintenance Process"
          description="Reliable maintenance strategies to ensure long-term success of your app."
          processes={appMaintenanceProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <FAQSection />
      </div>
    </div>
  );
};

export default page;
