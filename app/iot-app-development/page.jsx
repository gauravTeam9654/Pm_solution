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
  const iotAppProcesses = [
    {
      title: "IoT App Requirements Analysis",
      description:
        "We assess your business goals and IoT ecosystem to define requirements for user-friendly, scalable IoT applications.",
    },
    {
      title: "IoT App Design & Prototyping",
      description:
        "We create intuitive app designs and prototypes tailored to your IoT devices, ensuring seamless user experiences.",
    },
    {
      title: "Integration & API Development",
      description:
        "We develop APIs and integration plans to connect IoT apps with devices and platforms for real-time data flow.",
    },
    {
      title: "App Development & Testing",
      description:
        "We build and rigorously test IoT apps to ensure reliability, performance, and compatibility across platforms.",
    },
    {
      title: "User Training & Deployment",
      description:
        "We provide training and support to ensure smooth app deployment and user adoption for your IoT solutions.",
    },
    {
      title: "Maintenance & Optimization",
      description:
        "We offer ongoing support, updates, and optimization to keep your IoT apps secure, scalable, and high-performing.",
    },
  ];

  const coreIotAppSolutions = {
    title: "Core IoT App Development Solutions",
    subtitle:
      "Build powerful IoT applications with our comprehensive development services. We deliver user-centric, secure, and scalable apps that enhance your IoT ecosystem.",
    services: [
      {
        title: "Cross-Platform IoT Apps",
        description:
          "Develop apps for iOS, Android, and web that seamlessly integrate with IoT devices for consistent user experiences.",
        hasKnowMore: true,
      },
      {
        title: "Real-Time Data Visualization",
        description:
          "Create intuitive dashboards and visualizations to display IoT data in real-time, empowering users with insights.",
        hasKnowMore: true,
      },
      {
        title: "IoT App Security",
        description:
          "Implement robust security features, including encryption and authentication, to protect IoT app data and users.",
        hasKnowMore: false,
      },
      {
        title: "Custom IoT API Development",
        description:
          "Build tailored APIs to enable seamless communication between IoT apps, devices, and cloud platforms.",
        hasKnowMore: true,
      },
      {
        title: "Cloud-Connected IoT Apps",
        description:
          "Develop cloud-based IoT apps to enhance scalability, accessibility, and data management for your IoT solutions.",
        hasKnowMore: false,
      },
      {
        title: "User Interface & Experience Design",
        description:
          "Design intuitive and engaging UI/UX for IoT apps to ensure ease of use and high user satisfaction.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedIotAppSolutions = {
    title: "Advanced IoT App Development Technologies",
    subtitle:
      "Stay ahead with cutting-edge IoT app development solutions. We leverage advanced technologies to build innovative, future-ready IoT applications.",
    services: [
      {
        title: "AI-Enhanced IoT Apps",
        description:
          "Integrate AI to enable predictive analytics, personalized experiences, and intelligent automation in IoT apps.",
        hasKnowMore: true,
      },
      {
        title: "Edge Computing for IoT Apps",
        description:
          "Build apps that leverage edge computing for low-latency data processing and enhanced IoT device performance.",
        hasKnowMore: false,
      },
      {
        title: "Blockchain-Integrated IoT Apps",
        description:
          "Incorporate blockchain for secure data sharing and transparent transactions within IoT applications.",
        hasKnowMore: true,
      },
      {
        title: "AR/VR IoT App Interfaces",
        description:
          "Create immersive IoT app experiences with AR/VR interfaces for industries like smart homes and healthcare.",
        hasKnowMore: false,
      },
      {
        title: "5G-Optimized IoT Apps",
        description:
          "Develop apps optimized for 5G networks to ensure high-speed, reliable connectivity for IoT devices.",
        hasKnowMore: true,
      },
      {
        title: "IoT App Automation Testing",
        description:
          "Implement automated testing frameworks to ensure IoT app reliability across diverse devices and scenarios.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749107181/iotapp_mqh2tj.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "IoT App Development Services", path: null },
        ]}
        title="IoT App Development Services"
        description="Build innovative IoT applications that connect devices, deliver real-time insights, and enhance user experiences. We create scalable, secure, and user-centric apps for your IoT ecosystem."
        ctaText="Explore IoT App Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("IoT App Solutions CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreIotAppSolutions} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="IoT App Development"
          description="Design and develop innovative IoT applications that seamlessly connect devices, enable real-time data processing, and enhance user experiences."
        />
      </div>

      <ConsultingServices {...advancedIotAppSolutions} />

      <DaynmicProcessTimeline
        id="iot-app-process"
        title="Our IoT App Development Methodology"
        description="A strategic approach to IoT app development, ensuring seamless integration with devices, secure data handling, and exceptional user experiences."
        processes={iotAppProcesses}
      />

      {/* <div className="bg-slate-800 ">
        <MultiPlatformHero />
      </div> */}
      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
