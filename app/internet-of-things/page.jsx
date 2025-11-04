"use client";
import React from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import ConsultingServices from "@/components/ui/shared/ConsultingServices";
import IndustryShowcase from "@/components/ui/IndustryShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import EnquirySection from "@/components/ui/EnquirySection";
import BannerComponent from "@/components/ui/BannerComponent";

const page = () => {
  const iotProcesses = [
    {
      title: "IoT Needs Assessment",
      description:
        "We analyze your business requirements and existing infrastructure to identify IoT opportunities and design tailored solutions.",
    },
    {
      title: "IoT Solution Design",
      description:
        "We architect scalable IoT architectures to connect devices, collect data, and enable intelligent decision-making.",
    },
    {
      title: "Device & Platform Integration",
      description:
        "We develop integration plans to connect IoT devices with platforms, ensuring seamless data flow and interoperability.",
    },
    {
      title: "Implementation & Deployment",
      description:
        "We deploy IoT solutions with precision, ensuring secure connectivity and optimal performance across devices.",
    },
    {
      title: "Training & User Enablement",
      description:
        "We provide training to equip your team with the skills to manage and leverage IoT systems effectively.",
    },
    {
      title: "Monitoring & Optimization",
      description:
        "We offer continuous monitoring and analytics to optimize IoT performance, ensuring reliability and scalability.",
    },
  ];

  const coreIotSolutions = {
    title: "Core IoT Solutions",
    subtitle:
      "Transform your business with our comprehensive IoT solutions. We deliver connected systems that enable real-time insights, automation, and operational efficiency.",
    services: [
      {
        title: "IoT Device Management",
        description:
          "Manage and monitor connected devices with platforms that ensure security, scalability, and seamless operation.",
        hasKnowMore: true,
      },
      {
        title: "Real-Time Data Analytics",
        description:
          "Harness IoT data with analytics tools to gain actionable insights and drive informed decision-making.",
        hasKnowMore: true,
      },
      {
        title: "IoT Platform Integration",
        description:
          "Integrate IoT devices with cloud or edge platforms for efficient data processing and system interoperability.",
        hasKnowMore: false,
      },
      {
        title: "IoT Security Solutions",
        description:
          "Protect your IoT ecosystem with robust security measures, including encryption and threat detection.",
        hasKnowMore: true,
      },
      {
        title: "Cloud-Based IoT Infrastructure",
        description:
          "Leverage cloud solutions to scale IoT deployments, reduce costs, and enhance data accessibility.",
        hasKnowMore: false,
      },
      {
        title: "Edge Computing for IoT",
        description:
          "Process data closer to the source with edge computing to reduce latency and improve performance.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedIotSolutions = {
    title: "Advanced IoT Technologies",
    subtitle:
      "Stay ahead with cutting-edge IoT innovations. Our solutions empower your business with intelligent, connected systems for future-ready operations.",
    services: [
      {
        title: "AI-Powered IoT Analytics",
        description:
          "Use AI and machine learning to analyze IoT data, predict trends, and automate decision-making processes.",
        hasKnowMore: true,
      },
      {
        title: "5G IoT Connectivity",
        description:
          "Leverage high-speed 5G networks to enhance IoT device connectivity and enable real-time applications.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain for IoT Security",
        description:
          "Implement blockchain to ensure secure, transparent data exchanges across IoT devices and networks.",
        hasKnowMore: true,
      },
      {
        title: "Smart Sensor Integration",
        description:
          "Deploy advanced sensors to monitor environments, assets, or processes in real-time for enhanced insights.",
        hasKnowMore: false,
      },
      {
        title: "Digital Twin for IoT",
        description:
          "Create virtual replicas of physical assets to optimize performance, predict failures, and test scenarios.",
        hasKnowMore: true,
      },
      {
        title: "IoT-Driven Predictive Maintenance",
        description:
          "Use IoT data to predict equipment failures and schedule maintenance, reducing downtime and costs.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750413664/iot2_ppwdpp.webp"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "IoT Services", path: null },
        ]}
        title="IoT Services"
        description="Revolutionize your operations with innovative IoT solutions. We deliver connected systems that enable real-time insights, automation, and scalability for smarter businesses."
        ctaText="Explore IoT Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("IoT Solutions CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreIotSolutions} />

      <BannerComponent />

      <ConsultingServices {...advancedIotSolutions} />

      <DaynmicProcessTimeline
        id="iot-process"
        title="Our IoT Solution Methodology"
        description="A strategic approach to IoT transformation, ensuring seamless device integration, secure data flow, and maximum value for your connected ecosystem."
        processes={iotProcesses}
      />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Internet of Things (IoT)"
          description="Connect devices, collect real-time data, and enable intelligent automation with scalable and secure IoT solutions tailored to your business."
        />
      </div>
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
