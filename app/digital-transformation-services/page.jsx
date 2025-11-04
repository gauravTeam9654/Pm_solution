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
  const digitalTransformationProcesses = [
    {
      title: "Digital Strategy Formulation",
      description:
        "We assess your business goals and market dynamics to create a tailored digital strategy that drives innovation and growth.",
    },
    {
      title: "Technology Assessment & Selection",
      description:
        "We evaluate your current technology stack and recommend solutions to enable seamless digital transformation.",
    },
    {
      title: "Process Optimization Design",
      description:
        "We redesign business processes to leverage digital tools, enhancing efficiency and customer experience.",
    },
    {
      title: "Solution Implementation",
      description:
        "We deploy digital solutions with precision, ensuring alignment with your transformation objectives and minimal disruption.",
    },
    {
      title: "Employee Enablement & Training",
      description:
        "We provide training and change management to empower your workforce to embrace digital tools and workflows.",
    },
    {
      title: "Continuous Innovation & Scaling",
      description:
        "We monitor performance and iterate solutions to sustain transformation and scale with your business growth.",
    },
  ];

  const coreDigitalTransformationServices = {
    title: "Core Digital Transformation Services",
    subtitle:
      "Revolutionize your business with our core digital transformation services, designed to modernize operations, enhance customer engagement, and drive sustainable growth.",
    services: [
      {
        title: "Digital Strategy Development",
        description:
          "Craft a comprehensive digital roadmap to align technology with your business vision and market demands.",
        hasKnowMore: true,
      },
      {
        title: "Customer Experience Transformation",
        description:
          "Enhance customer interactions with personalized, data-driven digital experiences across all touchpoints.",
        hasKnowMore: true,
      },
      {
        title: "Process Automation",
        description:
          "Streamline operations with intelligent automation, reducing costs and improving efficiency across workflows.",
        hasKnowMore: false,
      },
      {
        title: "Cloud Adoption & Modernization",
        description:
          "Leverage cloud technologies to enhance scalability, agility, and collaboration across your organization.",
        hasKnowMore: true,
      },
      {
        title: "Data-Driven Decision Making",
        description:
          "Unlock insights with advanced analytics platforms to drive informed decisions and competitive advantage.",
        hasKnowMore: false,
      },
      {
        title: "Digital Culture Enablement",
        description:
          "Foster a digital-first culture with strategies to align teams and processes with transformation goals.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedDigitalTransformationServices = {
    title: "Advanced Digital Transformation Technologies",
    subtitle:
      "Embrace next-generation technologies to accelerate your digital transformation journey and position your business as an industry leader.",
    services: [
      {
        title: "Artificial Intelligence & Machine Learning",
        description:
          "Integrate AI and ML to automate processes, personalize customer experiences, and predict market trends.",
        hasKnowMore: true,
      },
      {
        title: "Internet of Things (IoT) Solutions",
        description:
          "Implement IoT to connect assets, optimize operations, and deliver real-time insights for smarter decision-making.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain for Digital Trust",
        description:
          "Utilize blockchain to enhance transparency, security, and trust in digital transactions and processes.",
        hasKnowMore: true,
      },
      {
        title: "Augmented & Virtual Reality",
        description:
          "Transform customer and employee experiences with immersive AR/VR solutions for training, marketing, and engagement.",
        hasKnowMore: false,
      },
      {
        title: "Low-Code Development Platforms",
        description:
          "Accelerate application development with low-code platforms to rapidly deploy digital solutions.",
        hasKnowMore: true,
      },
      {
        title: "Digital Twin Implementation",
        description:
          "Create digital twins to simulate and optimize processes, products, and systems for enhanced performance.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749110152/digitaltransforamtion_rhfvix.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Digital Transformation Services", path: null },
        ]}
        title="Digital Transformation Services"
        description="Empower your business with cutting-edge digital transformation services to modernize operations, enhance customer experiences, and achieve sustainable growth in a digital-first world."
        ctaText="Explore Digital Transformation Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Digital Transformation CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreDigitalTransformationServices} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Digital Transformation Services"
          description="Accelerate your business growth by leveraging cutting-edge technologies and innovative strategies for seamless digital transformation."
        />
      </div>

      <ConsultingServices {...advancedDigitalTransformationServices} />

      <DaynmicProcessTimeline
        id="digital-transformation-process"
        title="Our Digital Transformation Methodology"
        description="A structured approach to digital transformation that ensures alignment with your business goals, seamless execution, and measurable outcomes for long-term success."
        processes={digitalTransformationProcesses}
      />
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
