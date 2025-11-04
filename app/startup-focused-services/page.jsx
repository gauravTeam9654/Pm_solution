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
  const startupServiceProcesses = [
    {
      title: "Ideation & Concept Validation",
      description:
        "Collaborate to refine your startup idea, validate its feasibility, and align it with market needs and opportunities.",
    },
    {
      title: "Market Research & Positioning",
      description:
        "Conduct thorough market analysis to identify your target audience and craft a unique value proposition for your startup.",
    },
    {
      title: "MVP Development Strategy",
      description:
        "Plan and prioritize features for a minimum viable product (MVP) to test your concept with real users efficiently.",
    },
    {
      title: "Funding & Pitch Preparation",
      description:
        "Develop compelling pitch decks and financial models to attract investors and secure funding for your startup.",
    },
    {
      title: "Technology & Scalability Planning",
      description:
        "Select a scalable tech stack and architecture to support your startup’s growth and future-proof your product.",
    },
    {
      title: "Growth Strategy & Market Entry",
      description:
        "Create a go-to-market plan and growth strategies to launch your startup successfully and drive early traction.",
    },
  ];

  const sampleData = {
    title: "Our Startup-Focused Services",
    subtitle:
      "Turn your startup vision into reality with our tailored services. We provide strategic guidance, technical expertise, and market insights to help your startup thrive in competitive landscapes.",
    services: [
      {
        title: "Startup Ideation & Validation",
        description:
          "We help refine your startup idea, validate its potential, and ensure it meets market demands through research and testing.",
        hasKnowMore: false,
      },
      {
        title: "Market Opportunity Analysis",
        description:
          "Our team analyzes market trends and customer needs to position your startup for maximum impact and differentiation.",
        hasKnowMore: false,
      },
      {
        title: "MVP Development Consulting",
        description:
          "We guide you in building a lean MVP, prioritizing key features to validate your concept and attract early adopters.",
        hasKnowMore: true,
      },
      {
        title: "Investor Pitch & Fundraising Support",
        description:
          "Our experts assist in crafting persuasive pitch decks and financial strategies to secure funding from investors.",
        hasKnowMore: false,
      },
      {
        title: "Tech Stack & Infrastructure Advisory",
        description:
          "We recommend scalable technologies and architectures to build a robust foundation for your startup’s growth.",
        hasKnowMore: false,
      },
      {
        title: "Go-to-Market & Growth Planning",
        description:
          "We develop tailored go-to-market strategies and growth plans to ensure your startup achieves traction and success.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749109560/strtupfocus_fsraej.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Startup-Focused Services", path: null },
        ]}
        title="Startup-Focused Services"
        description="Launch and grow your startup with expert guidance. Our team provides tailored solutions to validate your idea, secure funding, and achieve market success."
        ctaText="Explore Startup Services"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Startup Services CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...sampleData} />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Startup Solutions"
          description="Empowering startups with tailored strategies, tech solutions, and growth support to turn bold ideas into successful ventures."
        />
      </div>

      <DaynmicProcessTimeline
        id="startup-service-process"
        title="Our Startup Service Methodology"
        description="A proven approach to building successful startups through ideation, validation, strategic planning, and execution."
        processes={startupServiceProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
