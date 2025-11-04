"use client";
import React from "react";
import TechHero from "@/components/ui/shared/TechHero";
import TechGridSection from "@/components/ui/shared/TechGridSection";
import TechComparisonSection from "@/components/ui/shared/TechComparisonSection";

const gcpHeroData = {
  title: "Google Cloud Platform",
  subtitle: "Data-driven cloud solutions powered by Google's innovation",
  description:
    "We leverage Google Cloud's cutting-edge infrastructure and AI capabilities to build applications that harness the power of data analytics and machine learning at scale.",
  imageUrl:
    "https://images.unsplash.com/photo-1551808525-51a94da548ce?w=600&h=400&fit=crop",
  technologies: [
    "Compute Engine",
    "Cloud Functions",
    "BigQuery",
    "Cloud Storage",
    "Cloud CDN",
  ],
  primaryColor: "green",
};

const gcpCenterData = {
  title: "Analytics-First Cloud Solutions",
  subtitle: "Unleashing insights with Google's data and AI expertise",
  description:
    "Our Google Cloud expertise transforms raw data into actionable insights, combining world-class analytics with the infrastructure that powers Google's own services.",
  backgroundImage:
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=1200&h=600&fit=crop",
  technologies: [
    "Advanced Analytics",
    "Global Network",
    "99.95% Uptime",
    "Carbon Neutral",
  ],
  primaryColor: "green",
};

const gcpGridData = {
  title: "Our Google Cloud Technology Stack",
  subtitle: "Data analytics and AI-powered solutions for modern applications",
  technologies: [
    {
      name: "Compute Engine & GKE",
      icon: "Performance",
      description: "Scalable virtual machines and managed Kubernetes clusters",
      features: [
        "Custom machine types",
        "Preemptible instances",
        "Live migration",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud5_n4efdr.avif",
    },
    {
      name: "Cloud Functions & Run",
      icon: "Performance",
      description:
        "Serverless computing platform for event-driven applications",
      features: ["Zero server management", "Pay-per-request", "Auto-scaling"],

      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud2_e8fd9w.avif",
    },
    {
      name: "BigQuery & Firestore",
      icon: "Database",
      description: "Serverless data warehouse and NoSQL document database",
      features: ["Real-time analytics", "Petabyte scale", "Multi-region sync"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud3_uipo2g.avif",
    },
    {
      name: "Cloud Storage & CDN",
      icon: "Web",
      description: "Object storage with global content delivery network",
      features: ["11 9's durability", "Multi-regional storage", "Edge caching"],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud6_lii6xs.avif",
    },
    {
      name: "Identity & Security",
      icon: "Security",
      description: "Cloud identity and access management with BeyondCorp",
      features: [
        "Zero-trust security",
        "Identity federation",
        "Binary authorization",
      ],
      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185596/cloud4_oddjir.avif",
    },
    {
      name: "AI Platform & AutoML",
      icon: "AI",
      description: "Machine learning platform with pre-trained models",
      features: ["Vision API", "Natural Language AI", "Custom model training"],

      imageUrl:
        "https://res.cloudinary.com/dwyqvicfz/image/upload/v1749185595/cloud1_m6bqyk.avif",
    },
  ],
  primaryColor: "green",
};

const gcpComparisonData = {
  title: "The Google Cloud Advantage",
  subtitle: "See how Google Cloud accelerates innovation with data and AI",
  beforeTitle: "Traditional Data Centers",
  afterTitle: "With Google Cloud Platform",
  comparisons: [
    {
      category: "Data Analytics",
      before:
        "Complex ETL processes, expensive data warehouses, limited real-time analytics",
      after:
        "BigQuery serverless analytics, real-time streaming, petabyte-scale processing",
    },
    {
      category: "Machine Learning",
      before:
        "Custom ML infrastructure, complex model training, limited AI expertise",
      after:
        "AutoML for custom models, pre-trained APIs, TensorFlow integration",
    },
    {
      category: "Global Network",
      before:
        "Limited bandwidth, high latency, expensive international connectivity",
      after:
        "Google's private fiber network, edge locations, premium tier networking",
    },
    {
      category: "Sustainability",
      before:
        "High energy costs, carbon footprint concerns, inefficient cooling",
      after:
        "Carbon-neutral cloud, 100% renewable energy, industry-leading efficiency",
    },
  ],
  primaryColor: "green",
};

const page = () => {
  return (
    <div className="min-h-screen">
      <TechHero {...gcpHeroData} />
      <TechGridSection {...gcpGridData} />
      <TechComparisonSection {...gcpComparisonData} />
    </div>
  );
};

export default page;
