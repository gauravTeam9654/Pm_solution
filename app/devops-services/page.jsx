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
  const devopsProcesses = [
    {
      title: "DevOps Assessment & Strategy",
      description:
        "We evaluate your current development and operations workflows to design a tailored DevOps strategy that enhances collaboration and efficiency.",
    },
    {
      title: "CI/CD Pipeline Design",
      description:
        "We architect scalable CI/CD pipelines to automate builds, testing, and deployments, ensuring faster and reliable software delivery.",
    },
    {
      title: "Infrastructure Automation Planning",
      description:
        "We create plans to implement infrastructure as code and automation tools, minimizing manual effort and ensuring consistency.",
    },
    {
      title: "Implementation & Deployment",
      description:
        "We deploy DevOps tools and pipelines with rigorous management to ensure seamless integration and minimal downtime.",
    },
    {
      title: "Training & Team Enablement",
      description:
        "We provide training to empower your teams with DevOps best practices, tools, and processes for continuous improvement.",
    },
    {
      title: "Monitoring & Optimization",
      description:
        "We offer continuous monitoring and optimization services to ensure high availability, performance, and scalability of your systems.",
    },
  ];

  const coreDevopsSolutions = {
    title: "Core DevOps Solutions",
    subtitle:
      "Transform your software delivery with our comprehensive DevOps solutions. We provide tools and practices to streamline development, deployment, and operations for maximum efficiency.",
    services: [
      {
        title: "Continuous Integration & Deployment (CI/CD)",
        description:
          "Automate your software delivery pipeline with CI/CD tools that enable rapid, reliable, and consistent deployments.",
        hasKnowMore: true,
      },
      {
        title: "Infrastructure as Code (IaC)",
        description:
          "Manage infrastructure with code-based tools to ensure consistency, scalability, and reproducibility across environments.",
        hasKnowMore: true,
      },
      {
        title: "Monitoring & Logging Solutions",
        description:
          "Gain real-time insights with advanced monitoring and logging tools to ensure system performance and quick issue resolution.",
        hasKnowMore: false,
      },
      {
        title: "Containerization & Orchestration",
        description:
          "Leverage Docker and Kubernetes to build, deploy, and manage containerized applications for scalability and portability.",
        hasKnowMore: true,
      },
      {
        title: "Cloud Infrastructure Management",
        description:
          "Optimize cloud resources with managed services for AWS, Azure, or GCP, ensuring cost-efficiency and scalability.",
        hasKnowMore: false,
      },
      {
        title: "Automated Testing Frameworks",
        description:
          "Implement automated testing suites to ensure code quality and accelerate development cycles with confidence.",
        hasKnowMore: false,
      },
    ],
  };

  const advancedDevopsSolutions = {
    title: "Advanced DevOps Technologies",
    subtitle:
      "Stay ahead in software delivery with cutting-edge DevOps technologies. Our solutions drive innovation, scalability, and reliability in your development lifecycle.",
    services: [
      {
        title: "AI-Driven DevOps Automation",
        description:
          "Use AI to optimize CI/CD pipelines, predict system failures, and automate resource allocation for smarter operations.",
        hasKnowMore: true,
      },
      {
        title: "Serverless Architecture",
        description:
          "Build and deploy applications with serverless frameworks to reduce overhead and improve scalability and cost-efficiency.",
        hasKnowMore: false,
      },
      {
        title: "GitOps Workflows",
        description:
          "Implement GitOps practices to manage infrastructure and deployments declaratively, ensuring consistency and auditability.",
        hasKnowMore: true,
      },
      {
        title: "Chaos Engineering",
        description:
          "Proactively test system resilience with chaos engineering to identify weaknesses and ensure high availability.",
        hasKnowMore: false,
      },
      {
        title: "Site Reliability Engineering (SRE)",
        description:
          "Adopt SRE practices to balance reliability and innovation, ensuring robust systems and seamless user experiences.",
        hasKnowMore: true,
      },
      {
        title: "Zero Trust Security Integration",
        description:
          "Enhance DevOps security with zero trust frameworks, ensuring secure access and data protection across pipelines.",
        hasKnowMore: false,
      },
    ],
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749107181/devops_pvxwdg.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "DevOps Services", path: null },
        ]}
        title="DevOps Services"
        description="Revolutionize your software delivery with innovative DevOps solutions. We deliver tools and practices that enhance collaboration, automate workflows, and ensure scalable, reliable systems."
        ctaText="Explore DevOps Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("DevOps Solutions CTA clicked")}
        showTestimonial={false}
      />

      <ConsultingServices {...coreDevopsSolutions} />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="DevOps Services"
          description="Accelerate software delivery and improve collaboration with comprehensive DevOps solutions, including CI/CD, automation, and infrastructure management."
        />
      </div>

      <ConsultingServices {...advancedDevopsSolutions} />

      <DaynmicProcessTimeline
        id="devops-process"
        title="Our DevOps Solution Methodology"
        description="A proven approach to DevOps transformation, ensuring seamless integration of tools, enhanced collaboration, and maximum value delivery for your development lifecycle."
        processes={devopsProcesses}
      />

      <BusinessCardsCarousel />
      <IndustryShowcase />
      <EnquirySection />
    </div>
  );
};

export default page;
