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
  const itConsultingProcesses = [
    {
      title: "IT Strategy & Assessment",
      description:
        "We evaluate your current IT landscape, identifying gaps and opportunities to align technology with your business objectives.",
    },
    {
      title: "Technology Roadmap Development",
      description:
        "We craft strategic IT roadmaps that prioritize initiatives, optimize resources, and drive digital transformation.",
    },
    {
      title: "System Integration Planning",
      description:
        "We design integration strategies to connect disparate systems, ensuring seamless data flow and operational efficiency.",
    },
    {
      title: "Implementation & Execution",
      description:
        "We manage the deployment of IT solutions with precision, ensuring timely delivery and alignment with business goals.",
    },
    {
      title: "Training & Adoption Support",
      description:
        "We provide training and change management to empower your team, ensuring smooth adoption of new technologies.",
    },
    {
      title: "Continuous IT Optimization",
      description:
        "We offer ongoing support, monitoring, and optimization to keep your IT systems agile, secure, and high-performing.",
    },
  ];

  const coreITConsultingServices = {
    title: "Core IT Consulting Services",
    subtitle:
      "Maximize your business potential with our expert IT consulting services. We provide strategic guidance and innovative solutions to optimize your technology ecosystem and drive business success.",
    services: [
      {
        title: "IT Strategy & Planning",
        description:
          "Develop a robust IT strategy aligned with your business goals, ensuring technology drives growth and efficiency.",
        hasKnowMore: true,
      },
      {
        title: "Digital Transformation Consulting",
        description:
          "Accelerate your digital journey with tailored strategies to modernize processes, adopt new technologies, and stay competitive.",
        hasKnowMore: true,
      },
      {
        title: "IT Infrastructure Optimization",
        description:
          "Enhance the performance, scalability, and security of your IT infrastructure with our expert optimization services.",
        hasKnowMore: false,
      },
      {
        title: "Cybersecurity Consulting",
        description:
          "Safeguard your business with comprehensive cybersecurity strategies, including risk assessments and compliance solutions.",
        hasKnowMore: true,
      },
      {
        title: "Cloud Strategy & Migration",
        description:
          "Transition to the cloud with confidence using our strategic planning and migration services for seamless scalability.",
        hasKnowMore: false,
      },
      {
        title: "IT Governance & Compliance",
        description:
          "Ensure compliance and manage risks with governance frameworks tailored to your industry and regulatory requirements.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedITConsultingServices = {
    title: "Advanced IT Consulting Solutions",
    subtitle:
      "Leverage cutting-edge technologies and innovative strategies to stay ahead in a rapidly evolving digital landscape. Our advanced IT consulting services empower your business for future success.",
    services: [
      {
        title: "AI & Machine Learning Strategy",
        description:
          "Harness AI and ML to drive automation, predictive analytics, and intelligent decision-making across your operations.",
        hasKnowMore: true,
      },
      {
        title: "IoT Strategy & Implementation",
        description:
          "Develop IoT strategies to connect devices, optimize operations, and unlock data-driven insights for your business.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain Consulting",
        description:
          "Explore blockchain solutions to enhance security, transparency, and efficiency in your business processes.",
        hasKnowMore: true,
      },
      {
        title: "Data Analytics & Big Data",
        description:
          "Turn raw data into actionable insights with advanced analytics and big data solutions tailored to your needs.",
        hasKnowMore: false,
      },
      {
        title: "DevOps & Agile Transformation",
        description:
          "Adopt DevOps and agile methodologies to accelerate development, improve collaboration, and enhance delivery speed.",
        hasKnowMore: true,
      },
      {
        title: "IT Modernization Consulting",
        description:
          "Modernize legacy systems with strategic guidance to improve performance, reduce costs, and enable innovation.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749104255/aiconsulting_b3ohmg.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "IT Consulting Services", path: null },
        ]}
        title="IT Consulting Services"
        description="Elevate your business with expert IT consulting services designed to optimize technology, enhance security, and drive digital transformation for sustainable growth."
        ctaText="Explore IT Consulting Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("IT Consulting CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreITConsultingServices} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="IT Consulting Services"
          description="Empower your business with expert IT consulting to optimize technology strategies, improve efficiency, and drive digital transformation."
        />
      </div>

      <ConsultingServices {...advancedITConsultingServices} />

      <DaynmicProcessTimeline
        id="it-consulting-process"
        title="Our IT Consulting Methodology"
        description="A proven approach to IT consulting that ensures strategic alignment, seamless execution, and measurable results for your business transformation journey."
        processes={itConsultingProcesses}
      />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="IT Consulting Services"
          description="Empower your business with expert IT consulting services that drive digital transformation, optimize technology strategies, and deliver scalable, future-ready solutions."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
