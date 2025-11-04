"use client";
import React from "react";
import TechHero from "@/components/ui/shared/TechHero";
import TechGridSection from "@/components/ui/shared/TechGridSection";
import TechComparisonSection from "@/components/ui/shared/TechComparisonSection";
import EnquirySection from "@/components/ui/EnquirySection";

const awsHeroData = {
  title: "Amazon Web Services",
  subtitle: "Scalable cloud solutions for modern enterprises",
  description:
    "We leverage AWS's robust cloud platform to build scalable applications with advanced AI, global infrastructure, and enterprise-grade security.",
  imageUrl:
    "https://img.freepik.com/free-photo/videocamera-cloud_1048-1656.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740",
  technologies: ["EC2", "Lambda", "DynamoDB", "S3", "CloudFront"],
};

const awsGridData = {
  title: "Our AWS Technology Stack",
  subtitle: "Comprehensive AWS cloud solutions for scalable applications",
  technologies: [
    {
      name: "Amazon EC2",
      description: "Flexible compute resources with high-performance instances",
      features: [
        "Multiple instance types",
        "Auto Scaling",
        "Elastic Load Balancing",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud5_n4efdr.avif",
    },
    {
      name: "AWS Lambda",
      description: "Serverless computing for event-driven applications",
      features: ["Pay-per-use pricing", "Event triggers", "Automatic scaling"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud3_uipo2g.avif",
    },
    {
      name: "Amazon DynamoDB",
      description: "Fast, flexible NoSQL database service",
      features: [
        "Single-digit millisecond latency",
        "Global tables",
        "Multi-region replication",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud6_lii6xs.avif",
    },
    {
      name: "Amazon S3 & CloudFront",
      description: "Secure, durable storage with global content delivery",
      features: ["Storage classes", "Global edge locations", "Data encryption"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud4_oddjir.avif",
    },
    {
      name: "AWS IAM",
      description: "Secure identity and access management",
      features: ["Fine-grained permissions", "MFA", "Role-based access"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud1_m6bqyk.avif",
    },
    {
      name: "AWS AI & Machine Learning",
      description: "Advanced AI tools and machine learning services",
      features: ["SageMaker", "Rekognition", "Lex"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud2_e8fd9w.avif",
    },
  ],
};

const awsComparisonData = {
  title: "The AWS Advantage",
  subtitle: "See how AWS powers your digital transformation",
  beforeTitle: "On-Premises Infrastructure",
  afterTitle: "With Amazon Web Services",
  comparisons: [
    {
      category: "AI & Machine Learning",
      before: "Complex ML setups, limited AI tools, high-cost infrastructure",
      after:
        "SageMaker for ML, pre-built AI services like Rekognition, cost-efficient",
    },
    {
      category: "Enterprise Integration",
      before: "Isolated systems, manual integrations, limited compatibility",
      after:
        "Seamless integration with AWS services, IAM for security, hybrid cloud support",
    },
    {
      category: "Global Presence",
      before: "Single data center, regional limitations, scalability issues",
      after: "Global regions, edge locations, high availability",
    },
    {
      category: "Development Experience",
      before:
        "Manual deployments, limited tooling, platform-specific workflows",
      after: "AWS CodePipeline, CodeBuild, automated CI/CD for faster delivery",
    },
  ],
  primaryColor: "orange",
};

const page = () => {
  return (
    <div className="min-h-screen">
      <TechHero {...awsHeroData} />
      <TechGridSection {...awsGridData} />
      <TechComparisonSection {...awsComparisonData} />
      <EnquirySection />
    </div>
  );
};

export default page;
