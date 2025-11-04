"use client";
import React from "react";
import TechHero from "@/components/ui/shared/TechHero";
import TechGridSection from "@/components/ui/shared/TechGridSection";
import TechComparisonSection from "@/components/ui/shared/TechComparisonSection";
import EnquirySection from "@/components/ui/EnquirySection";

const ibmHeroData = {
  title: "IBM Cloud",
  subtitle: "Secure, hybrid cloud solutions for modern enterprises",
  description:
    "We leverage IBM Cloud's enterprise-grade platform to deliver secure, AI-powered applications with hybrid multi-cloud capabilities and global scalability.",
  imageUrl:
    "https://img.freepik.com/free-photo/videocamera-cloud_1048-1656.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740",
  technologies: [
    "Virtual Servers",
    "Cloud Functions",
    "Cloudant",
    "Object Storage",
    "Content Delivery Network",
  ],
};

const ibmGridData = {
  title: "Our IBM Cloud Technology Stack",
  subtitle:
    "Comprehensive IBM Cloud solutions for secure, AI-driven applications",
  technologies: [
    {
      name: "IBM Cloud Virtual Servers",
      description:
        "Flexible, high-performance virtual servers for enterprise workloads",
      features: [
        "Customizable instances",
        "Auto-scaling",
        "Global availability",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud5_n4efdr.avif",
    },
    {
      name: "IBM Cloud Functions",
      description: "Serverless computing for event-driven applications",
      features: ["Pay-per-use pricing", "Event triggers", "Automatic scaling"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud3_uipo2g.avif",
    },
    {
      name: "IBM Cloudant",
      description: "Fully managed, distributed NoSQL database service",
      features: [
        "High availability",
        "Global replication",
        "JSON-based queries",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud6_lii6xs.avif",
    },
    {
      name: "IBM Cloud Object Storage",
      description: "Scalable, secure storage with global content delivery",
      features: ["Storage classes", "Data durability", "Encryption support"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud4_oddjir.avif",
    },
    {
      name: "IBM Cloud Identity and Access Management",
      description: "Secure identity and access control for cloud resources",
      features: [
        "Role-based access",
        "Single sign-on",
        "Multi-factor authentication",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud1_m6bqyk.avif",
    },
    {
      name: "IBM Watson AI",
      description: "Advanced AI and machine learning services",
      features: ["Watson Assistant", "Watson Discovery", "Machine Learning"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud2_e8fd9w.avif",
    },
  ],
};

const ibmComparisonData = {
  title: "The IBM Cloud Advantage",
  subtitle: "See how IBM Cloud transforms your digital journey",
  beforeTitle: "On-Premises Infrastructure",
  afterTitle: "With IBM Cloud",
  comparisons: [
    {
      category: "AI & Machine Learning",
      before: "Complex ML setups, limited AI tools, high-cost infrastructure",
      after:
        "Watson AI services, pre-built models, cost-effective ML solutions",
    },
    {
      category: "Enterprise Integration",
      before: "Siloed systems, complex integrations, limited compatibility",
      after:
        "Seamless hybrid cloud integration, IAM for security, Red Hat OpenShift support",
    },
    {
      category: "Global Presence",
      before: "Single data center, regional limitations, scalability issues",
      after: "Global data centers, multi-zone regions, high availability",
    },
    {
      category: "Development Experience",
      before:
        "Manual deployments, limited tooling, platform-specific workflows",
      after: "IBM Cloud Pak for Data, DevOps tools, automated CI/CD pipelines",
    },
  ],
  primaryColor: "blue",
};

const page = () => {
  return (
    <div className="min-h-screen">
      <TechHero {...ibmHeroData} />
      <TechGridSection {...ibmGridData} />
      <TechComparisonSection {...ibmComparisonData} />
      <EnquirySection />
    </div>
  );
};

export default page;
