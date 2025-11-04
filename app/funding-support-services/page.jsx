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
  const fundingProcesses = [
    {
      title: "Funding Strategy Development",
      description:
        "We craft tailored funding strategies, identifying the best funding sources, from venture capital to grants, to align with your business goals.",
    },
    {
      title: "Pitch Deck Creation",
      description:
        "We design compelling pitch decks that clearly communicate your vision, value proposition, and growth potential to attract investors.",
    },
    {
      title: "Financial Modeling & Valuation",
      description:
        "We build robust financial models and valuations to showcase your business’s potential and support funding negotiations.",
    },
    {
      title: "Investor Network Access",
      description:
        "We connect you with our network of investors, including VCs, angel investors, and strategic partners, to secure funding opportunities.",
    },
    {
      title: "Due Diligence Preparation",
      description:
        "We guide you through due diligence, ensuring all documentation and processes are investor-ready to streamline funding rounds.",
    },
    {
      title: "Post-Funding Growth Planning",
      description:
        "We provide strategic support to utilize funds effectively, driving growth and ensuring long-term success after securing investment.",
    },
  ];

  const sampleData = {
    title: "Our Funding Support Solutions",
    subtitle:
      "Secure the capital you need to grow with our expert funding support services. We guide you through every step, from crafting investor-ready materials to connecting with the right funding partners.",
    services: [
      {
        title: "Funding Opportunity Analysis",
        description:
          "We assess your business to identify the most suitable funding options, including equity, debt, and non-dilutive sources like grants.",
        hasKnowMore: false,
      },
      {
        title: "Investor Pitch Preparation",
        description:
          "We create persuasive pitch decks and train you to deliver impactful presentations that resonate with investors.",
        hasKnowMore: true,
      },
      {
        title: "Financial Projections & Modeling",
        description:
          "We develop detailed financial models to demonstrate scalability and profitability, strengthening your funding case.",
        hasKnowMore: false,
      },
      {
        title: "Investor Network Connections",
        description:
          "We leverage our extensive network to connect you with investors aligned with your industry and growth stage.",
        hasKnowMore: true,
      },
      {
        title: "Due Diligence Support",
        description:
          "We prepare comprehensive documentation and streamline due diligence to build investor confidence and accelerate funding.",
        hasKnowMore: false,
      },
      {
        title: "Post-Funding Strategy",
        description:
          "We help you allocate funds strategically, optimizing growth initiatives and ensuring sustainable scaling post-funding.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749109132/funddingsupport_izis8m.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Funding Support Services", path: null },
        ]}
        title="Funding Support Services"
        description="Fuel your business growth with our comprehensive funding support. From crafting investor-ready pitches to connecting with the right investors, we help you secure the capital needed to succeed."
        ctaText="Explore Funding Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Funding Support CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...sampleData} />
      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Funding Support"
          description="Secure the resources you need with expert guidance on fundraising, investor outreach, and pitch deck preparation to help scale your business."
        />
      </div>
      <DaynmicProcessTimeline
        id="funding-process"
        title="Our Funding Support Methodology"
        description="A strategic, investor-focused approach to securing funding, designed to maximize your chances of success and support sustainable business growth."
        processes={fundingProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
