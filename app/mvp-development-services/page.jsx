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
  const mvpProcesses = [
    {
      title: "Idea Validation & Market Research",
      description:
        "We dive into your vision, conducting market research and user interviews to validate your idea and ensure it solves real-world problems.",
    },
    {
      title: "Feature Prioritization & Scope Definition",
      description:
        "We work with you to identify must-have features for your MVP, focusing on core value to keep the scope lean and impactful.",
    },
    {
      title: "Rapid Prototyping & Design",
      description:
        "Using agile methods, we build functional prototypes with intuitive UI/UX to test your concept with real users quickly.",
    },
    {
      title: "Technical Architecture & Stack Selection",
      description:
        "We choose scalable, cost-effective technologies to build a robust MVP foundation that supports future growth.",
    },
    {
      title: "Development & Testing",
      description:
        "We develop your MVP with iterative testing, ensuring functionality, performance, and user satisfaction meet high standards.",
    },
    {
      title: "Launch & Iterative Feedback",
      description:
        "We launch your MVP to the market, gather user feedback, and refine the product to set the stage for full-scale development.",
    },
  ];

  const sampleData = {
    title: "Our MVP Development Solutions",
    subtitle:
      "Turn your vision into reality with our streamlined MVP development services. We create lean, user-focused prototypes to validate ideas, attract stakeholders, and accelerate market entry with minimal cost.",
    services: [
      {
        title: "Concept Validation & Market Fit",
        description:
          "We refine your idea through user research, competitive analysis, and validation sprints to ensure it resonates with your target audience.",
        hasKnowMore: false,
      },
      {
        title: "Core Feature Strategy",
        description:
          "We collaborate to prioritize essential features for your MVP, balancing functionality and simplicity to deliver maximum value early.",
        hasKnowMore: false,
      },
      {
        title: "Agile Prototype Development",
        description:
          "Using agile practices, we rapidly build and test prototypes, enabling early user feedback and iterative improvements.",
        hasKnowMore: true,
      },
      {
        title: "User-Centric Design",
        description:
          "Our UX experts craft intuitive, engaging interfaces to ensure your MVP delivers a seamless experience that drives adoption.",
        hasKnowMore: false,
      },
      {
        title: "Scalable Technical Planning",
        description:
          "We design a flexible technical architecture, selecting optimal tools to support your MVP’s growth and future scalability.",
        hasKnowMore: false,
      },
      {
        title: "Launch & Continuous Iteration",
        description:
          "We support your MVP launch, analyze real-world feedback, and iterate to refine the product for market success.",
        hasKnowMore: true,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749109132/mvpdev_lmoupr.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "MVP Development Services", path: null },
        ]}
        title="MVP Development Services"
        description="Launch your product idea with a lean, high-impact Minimum Viable Product. Our expert team delivers tailored MVP solutions to validate your concept and accelerate your path to market."
        ctaText="Explore MVP Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("MVP Development CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...sampleData} />
      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="MVP Development"
          description="Validate your startup idea fast with lean, scalable MVP development designed to attract investors and gather real user feedback early."
        />
      </div>
      <DaynmicProcessTimeline
        id="mvp-process"
        title="Our MVP Development Methodology"
        description="A streamlined, user-focused approach to building Minimum Viable Products that validate your idea, engage users, and pave the way for scalable growth."
        processes={mvpProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
