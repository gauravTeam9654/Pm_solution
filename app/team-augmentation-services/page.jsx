"use client";
import HiringHeroSection from "@/components/ui/shared/HiringHeroSection";
import TeamServicesSection from "@/components/ui/shared/TeamServicesSection";
import TechStacks from "@/components/ui/TechStacks";

import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import FAQSection from "@/components/ui/FAQSection";

const teamStats = [
  { number: "500+", label: "Developers Available" },
  { number: "48hrs", label: "Average Start Time" },
  { number: "95%", label: "Client Retention" },
];

const teamFeatures = [
  {
    title: "Pre-Vetted Talent",
    description:
      "All developers go through rigorous technical and cultural screening",
  },
  {
    title: "Flexible Scaling",
    description: "Scale your team up or down based on project requirements",
  },
  {
    title: "Seamless Integration",
    description:
      "Our professionals adapt quickly to your existing workflows and tools",
  },
];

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

const page = () => {
  return (
    <div>
      <HiringHeroSection
        title="Scale Your Team Instantly"
        subtitle="Get skilled developers and technical experts ready to integrate with your team"
        description="We provide pre-vetted professionals who seamlessly blend with your existing team culture and processes. Scale up or down based on your project needs."
        primaryButtonText="Get Started Today"
        primaryButtonLink="#contact"
        secondaryButtonText="View Our Talent"
        secondaryButtonLink="#developers"
        imageSrc="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
        imageAlt="Professional development team working together"
        stats={teamStats}
        features={teamFeatures}
      />

      <TeamServicesSection />
      <TechStacks />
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
  );
};

export default page;
