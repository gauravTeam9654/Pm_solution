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
  const enterpriseProcesses = [
    {
      title: "Enterprise Assessment & Analysis",
      description:
        "We conduct comprehensive analysis of your current systems, processes, and infrastructure to identify optimization opportunities and strategic improvements.",
    },
    {
      title: "Solution Architecture Design",
      description:
        "We design scalable enterprise architectures that integrate seamlessly with your existing systems while enabling future growth and innovation.",
    },
    {
      title: "Technology Integration Planning",
      description:
        "We develop detailed integration roadmaps that ensure smooth deployment of enterprise solutions with minimal business disruption.",
    },
    {
      title: "Implementation & Deployment",
      description:
        "We execute enterprise solution implementations with rigorous project management, ensuring on-time delivery and optimal performance.",
    },
    {
      title: "Training & Change Management",
      description:
        "We provide comprehensive training programs and change management support to ensure successful user adoption across your organization.",
    },
    {
      title: "Ongoing Support & Optimization",
      description:
        "We deliver continuous monitoring, maintenance, and optimization services to maximize ROI and ensure long-term enterprise solution success.",
    },
  ];

  const coreEnterpriseSolutions = {
    title: "Core Enterprise Solutions",
    subtitle:
      "Transform your business operations with our comprehensive enterprise solutions. We deliver scalable, secure, and integrated systems that drive efficiency and growth across your organization.",
    services: [
      {
        title: "Enterprise Resource Planning (ERP)",
        description:
          "Integrate all your business processes with comprehensive ERP solutions that streamline operations and provide real-time visibility across departments.",
        hasKnowMore: true,
      },
      {
        title: "Customer Relationship Management (CRM)",
        description:
          "Optimize customer interactions and sales processes with advanced CRM systems that enhance customer satisfaction and drive revenue growth.",
        hasKnowMore: true,
      },
      {
        title: "Business Intelligence & Analytics",
        description:
          "Transform data into actionable insights with powerful BI platforms that enable data-driven decision making across your enterprise.",
        hasKnowMore: false,
      },
      {
        title: "Enterprise Security Solutions",
        description:
          "Protect your business with comprehensive security frameworks including identity management, threat detection, and compliance solutions.",
        hasKnowMore: true,
      },
      {
        title: "Cloud Infrastructure & Migration",
        description:
          "Modernize your IT infrastructure with secure cloud solutions that improve scalability, reduce costs, and enhance operational flexibility.",
        hasKnowMore: false,
      },
      {
        title: "Workflow Automation",
        description:
          "Eliminate manual processes and boost productivity with intelligent automation solutions that streamline business workflows.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedEnterpriseSolutions = {
    title: "Advanced Enterprise Technologies",
    subtitle:
      "Stay ahead of the competition with cutting-edge enterprise technologies. We implement next-generation solutions that position your business for future success and digital transformation.",
    services: [
      {
        title: "Artificial Intelligence & Machine Learning",
        description:
          "Leverage AI and ML technologies to automate complex processes, predict trends, and unlock new business opportunities through intelligent automation.",
        hasKnowMore: true,
      },
      {
        title: "Internet of Things (IoT) Integration",
        description:
          "Connect and optimize your physical assets with IoT solutions that provide real-time monitoring, predictive maintenance, and operational insights.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain & Distributed Ledger",
        description:
          "Implement secure, transparent, and decentralized solutions using blockchain technology to enhance trust and efficiency in business processes.",
        hasKnowMore: true,
      },
      {
        title: "Enterprise Mobility Solutions",
        description:
          "Enable workforce mobility with secure mobile applications and device management solutions that maintain productivity anywhere, anytime.",
        hasKnowMore: false,
      },
      {
        title: "Digital Twin Technology",
        description:
          "Create virtual replicas of your physical systems to optimize performance, predict failures, and test scenarios in a risk-free environment.",
        hasKnowMore: true,
      },
      {
        title: "Microservices Architecture",
        description:
          "Build flexible, scalable applications with microservices architecture that enables rapid development and independent service scaling.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110153/enterposessolution_dma3zv.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Enterprise Solutions Services", path: null },
        ]}
        title="Enterprise Solutions Services"
        description="Transform your business with comprehensive enterprise solutions designed for scale, security, and performance. We deliver integrated systems that drive operational excellence and competitive advantage."
        ctaText="Explore Enterprise Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Enterprise Solutions CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreEnterpriseSolutions} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Enterprise-Focused Services"
          description="Deliver scalable, secure, and customized solutions designed to meet the complex needs of large enterprises and drive business growth."
        />
      </div>

      <ConsultingServices {...advancedEnterpriseSolutions} />

      <DaynmicProcessTimeline
        id="enterprise-process"
        title="Our Enterprise Solution Methodology"
        description="A systematic approach to enterprise transformation that ensures seamless integration, minimal disruption, and maximum value delivery for your organization."
        processes={enterpriseProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
