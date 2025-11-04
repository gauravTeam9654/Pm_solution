"use client";
import React from "react";
import TechHero from "@/components/ui/shared/TechHero";
import TechGridSection from "@/components/ui/shared/TechGridSection";
import TechComparisonSection from "@/components/ui/shared/TechComparisonSection";
import EnquirySection from "@/components/ui/EnquirySection";

const azureHeroData = {
  title: "Microsoft Azure",
  subtitle: "Intelligent cloud solutions for modern enterprises",
  description:
    "We harness Azure's comprehensive cloud ecosystem to deliver intelligent applications with AI integration, enterprise security, and seamless scalability.",
  imageUrl:
    "https://img.freepik.com/free-photo/videocamera-cloud_1048-1656.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740",
  technologies: ["Azure VMs", "Functions", "Cosmos DB", "Blob Storage", "CDN"],
};

const azureGridData = {
  title: "Our Azure Technology Stack",
  subtitle:
    "Comprehensive Microsoft cloud solutions for intelligent applications",
  technologies: [
    {
      name: "Azure Virtual Machines",
      description:
        "Flexible compute resources with enterprise-grade performance",
      features: ["Multiple VM sizes", "Auto-scaling", "Hybrid connectivity"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud5_n4efdr.avif",
    },
    {
      name: "Azure Functions",
      description: "Event-driven serverless computing platform",
      features: [
        "Consumption pricing",
        "Multiple triggers",
        "Seamless scaling",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud3_uipo2g.avif",
    },
    {
      name: "Azure Cosmos DB",
      description: "Globally distributed, multi-model database service",
      features: [
        "5 consistency levels",
        "Global distribution",
        "Multi-API support",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud6_lii6xs.avif",
    },
    {
      name: "Azure Storage & CDN",
      description:
        "Secure, scalable cloud storage with global content delivery",
      features: [
        "Hot/Cool/Archive tiers",
        "Global presence",
        "Advanced security",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud4_oddjir.avif",
    },
    {
      name: "Azure Active Directory",
      description: "Identity and access management for the cloud",
      features: ["Single sign-on", "Multi-factor auth", "Conditional access"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud1_m6bqyk.avif",
    },
    {
      name: "Azure AI & Cognitive Services",
      description: "Pre-built AI models and machine learning capabilities",
      features: ["Computer vision", "Natural language", "Custom ML models"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud2_e8fd9w.avif",
    },
  ],
};

const azureComparisonData = {
  title: "The Azure Advantage",
  subtitle: "See how Azure transforms your digital transformation journey",
  beforeTitle: "On-Premises Infrastructure",
  afterTitle: "With Microsoft Azure",
  comparisons: [
    {
      category: "AI & Machine Learning",
      before:
        "Complex ML infrastructure setup, limited AI capabilities, expensive GPU resources",
      after:
        "Pre-built AI services, AutoML capabilities, cognitive services ready to use",
    },
    {
      category: "Enterprise Integration",
      before:
        "Siloed systems, complex integrations, limited Office 365 connectivity",
      after:
        "Seamless Office 365 integration, unified identity, hybrid cloud connectivity",
    },
    {
      category: "Global Presence",
      before:
        "Limited geographic reach, single data center, regional constraints",
      after: "60+ regions worldwide, geo-redundancy, compliance across regions",
    },
    {
      category: "Development Experience",
      before:
        "Platform-specific tools, limited DevOps integration, manual deployments",
      after:
        "Visual Studio integration, Azure DevOps, automated CI/CD pipelines",
    },
  ],
  primaryColor: "blue",
};

const page = () => {
  return (
    <div className="min-h-screen">
      <TechHero {...azureHeroData} />
      <TechGridSection {...azureGridData} />
      <TechComparisonSection {...azureComparisonData} />
      <EnquirySection />
    </div>
  );
};

export default page;
