"use client";
import React from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import ConsultingServices from "@/components/ui/shared/ConsultingServices";
import IndustryShowcase from "@/components/ui/IndustryShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const agencyProcesses = [
    {
      title: "Agency Needs Assessment",
      description:
        "We analyze your agency's workflows, client needs, and creative goals to identify opportunities for optimization and growth.",
    },
    {
      title: "Creative Strategy Development",
      description:
        "We design tailored strategies that align with your agency's brand vision and client objectives to deliver impactful campaigns.",
    },
    {
      title: "Technology Integration Planning",
      description:
        "We create integration plans to seamlessly deploy agency-focused tools, ensuring minimal disruption to your creative processes.",
    },
    {
      title: "Campaign Implementation",
      description:
        "We execute campaign solutions with precision, leveraging project management to ensure timely delivery and measurable results.",
    },
    {
      title: "Training & Team Enablement",
      description:
        "We provide training and support to empower your team with the skills and tools needed to maximize campaign success.",
    },
    {
      title: "Performance Monitoring & Optimization",
      description:
        "We offer ongoing analytics and optimization services to ensure your campaigns deliver maximum ROI and client satisfaction.",
    },
  ];

  const coreAgencySolutions = {
    title: "Core Agency Solutions",
    subtitle:
      "Elevate your agency's performance with our tailored solutions. We provide tools and services to streamline workflows, enhance creativity, and drive client success.",
    services: [
      {
        title: "Marketing Automation Platforms",
        description:
          "Streamline repetitive tasks and nurture client leads with advanced marketing automation tools tailored for agencies.",
        hasKnowMore: true,
      },
      {
        title: "Client Relationship Management (CRM)",
        description:
          "Strengthen client relationships with CRM systems designed to track interactions, manage pipelines, and boost retention.",
        hasKnowMore: true,
      },
      {
        title: "Analytics & Reporting Dashboards",
        description:
          "Gain actionable insights with real-time analytics platforms that measure campaign performance and client outcomes.",
        hasKnowMore: false,
      },
      {
        title: "Creative Project Management",
        description:
          "Organize and track creative projects with tools that enhance collaboration and ensure on-time delivery for clients.",
        hasKnowMore: true,
      },
      {
        title: "Cloud-Based Collaboration Tools",
        description:
          "Enable seamless team and client collaboration with secure, cloud-based platforms for file sharing and communication.",
        hasKnowMore: false,
      },
      {
        title: "Content Management Systems (CMS)",
        description:
          "Simplify content creation and publishing with CMS platforms optimized for agency workflows and client needs.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedAgencySolutions = {
    title: "Advanced Agency Technologies",
    subtitle:
      "Stay ahead in the creative industry with cutting-edge technologies. We deliver innovative solutions to drive your agency's growth and client impact.",
    services: [
      {
        title: "AI-Powered Content Generation",
        description:
          "Leverage AI to create personalized content, optimize campaigns, and accelerate creative workflows for your clients.",
        hasKnowMore: true,
      },
      {
        title: "Programmatic Advertising",
        description:
          "Maximize ad performance with automated, data-driven advertising solutions that target the right audiences effectively.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain for Transparent Contracts",
        description:
          "Implement blockchain-based smart contracts to ensure transparent, secure, and efficient client agreements.",
        hasKnowMore: true,
      },
      {
        title: "Mobile Campaign Management",
        description:
          "Manage campaigns on the go with mobile-friendly tools that keep your team and clients connected anywhere, anytime.",
        hasKnowMore: false,
      },
      {
        title: "Augmented Reality (AR) Campaigns",
        description:
          "Create immersive client experiences with AR technologies that enhance engagement and brand storytelling.",
        hasKnowMore: true,
      },
      {
        title: "Dynamic Personalization Engines",
        description:
          "Deliver hyper-personalized content and campaigns with engines that adapt to client preferences in real time.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110849/agencydocused_glknfa.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Industries", path: "/industries" },
          { text: "Agency Solutions Services", path: null },
        ]}
        title="Agency Solutions Services"
        description="Empower your agency with innovative solutions designed for creativity, efficiency, and client success. We deliver tools and strategies to drive impactful campaigns and growth."
        ctaText="Explore Agency Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Agency Solutions CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreAgencySolutions} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Agency-Focused Services"
          description="Tailored solutions designed to help agencies enhance creativity, streamline workflows, and deliver exceptional client experiences."
        />
      </div>

      <ConsultingServices {...advancedAgencySolutions} />

      <DaynmicProcessTimeline
        id="agency-process"
        title="Our Agency Solution Methodology"
        description="A proven approach to agency transformation, ensuring seamless integration of tools, enhanced creativity, and maximum value for your clients."
        processes={agencyProcesses}
      />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Agency Digital Solutions"
          description="Deliver exceptional results for your clients with tailored digital solutions—ranging from web development and branding to automation and campaign execution."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
