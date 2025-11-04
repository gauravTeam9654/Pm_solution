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
  const growthProcesses = [
    {
      title: "Market Analysis & Opportunity Identification",
      description:
        "We analyze market trends, customer needs, and competitive landscapes to uncover high-potential growth opportunities for your business.",
    },
    {
      title: "Customer Acquisition Strategy",
      description:
        "We design targeted acquisition campaigns, leveraging digital channels and data-driven insights to attract and convert high-value customers.",
    },
    {
      title: "Brand Positioning & Messaging",
      description:
        "We craft compelling brand narratives and positioning strategies to differentiate your business and resonate with your target audience.",
    },
    {
      title: "Performance Marketing Optimization",
      description:
        "We optimize paid and organic marketing efforts, using analytics to maximize ROI and drive sustainable growth across channels.",
    },
    {
      title: "Customer Retention & Engagement",
      description:
        "We develop loyalty programs and engagement strategies to retain customers, increase lifetime value, and foster brand advocacy.",
    },
    {
      title: "Data-Driven Scaling",
      description:
        "We implement analytics and KPIs to monitor performance, enabling iterative refinements and scalable growth strategies.",
    },
  ];

  const sampleData = {
    title: "Our Growth Strategies Solutions",
    subtitle:
      "Unlock your business’s potential with tailored growth strategies. We combine market insights, innovative marketing, and data-driven approaches to drive sustainable expansion and maximize ROI.",
    services: [
      {
        title: "Market Expansion Planning",
        description:
          "We identify new markets and opportunities, creating strategic plans to expand your reach and capture untapped potential.",
        hasKnowMore: false,
      },
      {
        title: "Digital Marketing Excellence",
        description:
          "We design high-impact digital campaigns, leveraging SEO, PPC, and social media to boost visibility and conversions.",
        hasKnowMore: true,
      },
      {
        title: "Customer Journey Optimization",
        description:
          "We map and enhance customer journeys, ensuring seamless experiences that drive engagement and conversions.",
        hasKnowMore: false,
      },
      {
        title: "Brand Strategy Development",
        description:
          "We create distinctive brand identities and messaging to build trust and loyalty among your target audience.",
        hasKnowMore: false,
      },
      {
        title: "Data Analytics & Insights",
        description:
          "We harness data to provide actionable insights, enabling smarter decisions and optimized growth strategies.",
        hasKnowMore: true,
      },
      {
        title: "Retention & Loyalty Programs",
        description:
          "We design programs to retain customers and increase lifetime value through personalized engagement and rewards.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://img.freepik.com/free-photo/business-success-report-graph-concept_53876-121032.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_hybrid&w=740"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Growth Strategies Services", onClick: null },
        ]}
        title="Growth Strategies Services"
        description="Supercharge your business with customized growth strategies. Our expert team delivers data-driven solutions to expand your market presence, optimize marketing efforts, and drive sustainable growth."
        ctaText="Explore Growth Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Growth Strategies CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...sampleData} />
      <div className="bg-slate-800 ">
        <MultiPlatformHero />
      </div>
      <DaynmicProcessTimeline
        id="growth-process"
        title="Our Growth Strategies Methodology"
        description="A data-driven, customer-centric approach to crafting growth strategies that expand your reach, enhance brand value, and drive measurable results."
        processes={growthProcesses}
      />

      <div className="bg-slate-800 ">
        <MultiPlatformHero />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
