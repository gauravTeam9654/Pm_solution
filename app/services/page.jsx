"use client";
import React, { useState } from "react";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import TechStacks from "@/components/ui/TechStacks";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import EnquirySection from "@/components/ui/EnquirySection";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Code,
  Smartphone,
  Blocks,
  Bitcoin,
  ShoppingCart,
  TestTube,
  Cloud,
  Database,
  Brain,
  Gamepad2,
  Wifi,
  Settings,
} from "lucide-react";

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const router = useRouter();

  const services = [
    {
      title: "Software Development",
      path: "/software-development",
      icon: <Code className="w-8 h-8" />,
      description:
        "Custom enterprise software solutions built with cutting-edge technologies",
      subitems: [
        { title: "Custom Software", path: "/software-development-services" },
        { title: "Enterprise Software", path: "/enterprise-software-services" },
        { title: "Software Consulting", path: "/software-consulting-services" },
        { title: "Agile Development", path: "/agile-development-services" },
      ],
    },
    {
      title: "Application Development",
      path: "/application-development",
      icon: <Smartphone className="w-8 h-8" />,
      description: "End-to-end mobile and web application development services",
      subitems: [
        { title: "Web Applications", path: "/web-app-development-services" },
        {
          title: "Mobile Applications",
          path: "/mobile-app-development-services",
        },
        {
          title: "Native Applications",
          path: "/native-app-development-services",
        },
        { title: "iOS Applications", path: "/ios-app-development-services" },
        {
          title: "Android Applications",
          path: "/android-app-development-services",
        },
        {
          title: "React Native",
          path: "/react-native-app-development-services",
        },
        {
          title: "Flutter Applications",
          path: "/flutter-app-development-services",
        },
        { title: "Wearable Applications", path: "/wearable-app-development" },
        {
          title: "Top App Development India",
          path: "/top-app-development-company-in-india",
        },
        { title: "App Maintenance", path: "/app-maintenance-services" },
        { title: "UI/UX Design", path: "/ui-ux-design-services" },
      ],
    },
    {
      title: "Blockchain Solutions",
      path: "/blockchain",
      icon: <Blocks className="w-8 h-8" />,
      description:
        "Advanced blockchain development and decentralized solutions",
      subitems: [
        {
          title: "Blockchain Development",
          path: "/blockchain-development-services",
        },
        { title: "DeFi Development", path: "/defi-development-services" },
        {
          title: "DEX Development",
          path: "/decentralized-exchange-development-services",
        },
        {
          title: "Custom Blockchain",
          path: "/custom-blockchain-development-services",
        },
        {
          title: "Smart Contracts",
          path: "/smart-contracts-development-services",
        },
        {
          title: "Blockchain Consulting",
          path: "/blockchain-consulting-services",
        },
      ],
    },
    {
      title: "Cryptocurrency Services",
      path: "/crypto",
      icon: <Bitcoin className="w-8 h-8" />,
      description: "Comprehensive cryptocurrency and digital payment solutions",
      subitems: [
        {
          title: "Crypto Payment Gateway",
          path: "/crypto-payment-gateway-development-services",
        },
        {
          title: "Cryptocurrency Wallet",
          path: "/cryptocurrency-wallet-development-services",
        },
        {
          title: "Crypto Development",
          path: "/cryptocurrency-development-services",
        },
        {
          title: "Crypto Exchange",
          path: "/cryptocurrency-exchange-development-services",
        },
      ],
    },
    {
      title: "eCommerce Solutions",
      path: "/ecommerce",
      icon: <ShoppingCart className="w-8 h-8" />,
      description: "Complete eCommerce development and optimization services",
      subitems: [
        { title: "Store Development", path: "/store-development-services" },
        {
          title: "eCommerce Consulting",
          path: "/ecommerce-consulting-services",
        },
        { title: "Payment Integration", path: "/payment-integration-services" },
        { title: "Store Optimization", path: "/store-optimization-services" },
      ],
    },
    {
      title: "Quality Assurance & Testing",
      path: "/qa-testing",
      icon: <TestTube className="w-8 h-8" />,
      description: "Comprehensive testing and quality assurance services",
      subitems: [
        { title: "Automated Testing", path: "/automated-testing-services" },
        { title: "Quality Assurance", path: "/quality-assurance-services" },
        { title: "Performance Testing", path: "/performance-testing-services" },
        { title: "Security Testing", path: "/security-testing-services" },
      ],
    },
    {
      title: "Cloud Services",
      path: "/cloud-services",
      icon: <Cloud className="w-8 h-8" />,
      description: "Scalable cloud infrastructure and migration services",
      subitems: [
        { title: "Cloud Migration", path: "/cloud-migration-services" },
        { title: "Cloud Management", path: "/cloud-management-services" },
        { title: "Cloud Security", path: "/cloud-security-services" },
        { title: "Cloud Consulting", path: "/cloud-consulting-services" },
      ],
    },
    {
      title: "Data Solutions",
      path: "/data-solutions",
      icon: <Database className="w-8 h-8" />,
      description:
        "Advanced data analytics and business intelligence solutions",
      subitems: [
        { title: "Data Analytics", path: "/data-analytics-services" },
        { title: "Data Integration", path: "/data-integration-services" },
        { title: "Big Data Solutions", path: "/big-data-solutions-services" },
        { title: "Data Visualization", path: "/data-visualization-services" },
      ],
    },
    {
      title: "AI & Machine Learning",
      path: "/ai-ml",
      icon: <Brain className="w-8 h-8" />,
      description:
        "Cutting-edge artificial intelligence and machine learning solutions",
      subitems: [
        {
          title: "AI Applications",
          path: "/artificial-intelligence-app-development",
        },
        { title: "AI Technology", path: "/artificial-intelligence-technology" },
        { title: "Chatbot Development", path: "/chatbot-development-services" },
        { title: "AI Consulting", path: "/ai-consulting-services" },
      ],
    },
    {
      title: "AR/VR Development",
      path: "/ar-vr",
      icon: <Gamepad2 className="w-8 h-8" />,
      description: "Immersive augmented and virtual reality experiences",
      subitems: [
        {
          title: "AR Applications",
          path: "/augmented-reality-app-development",
        },
        { title: "VR Solutions", path: "/virtual-reality-app-development" },
        {
          title: "Metaverse Development",
          path: "/metaverse-development-services",
        },
        { title: "AR/VR Consulting", path: "/ar-vr-consulting-services" },
      ],
    },
    {
      title: "IoT Solutions",
      path: "/iot",
      icon: <Wifi className="w-8 h-8" />,
      description: "Internet of Things solutions for connected devices",
      subitems: [
        { title: "IoT Solutions", path: "/internet-of-things" },
        { title: "IoT Applications", path: "/iot-app-development" },
      ],
    },
    {
      title: "DevOps Services",
      path: "/devops",
      icon: <Settings className="w-8 h-8" />,
      description: "Streamlined development and operations workflows",
      subitems: [{ title: "DevOps Services", path: "/devops-services" }],
    },
  ];

  const handleServiceClick = (path) => {
    router.push(path);
  };

  const handleSubitemClick = (path) => {
    router.push(path);
  };

  return (
    <>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189224/nodejstech_tpwsbd.avif"
        breadcrumb={[]}
        title="Our Services"
        description="Explore our comprehensive range of services designed to help your business grow — from cutting-edge development to innovative digital solutions."
        ctaText="View All Services"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Our Services CTA clicked")}
        showTestimonial={false}
      />

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block">
              <h2 className="text-5xl font-bold text-slate-800 mb-6 leading-tight">
                Professional Services
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto mb-6"></div>
            </div>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Delivering excellence through comprehensive technology solutions
              designed to accelerate your business growth and digital
              transformation
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 "
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                {/* Service Card */}
                <div className="p-8">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center text-white mb-6 ">
                    {service.icon}
                  </div>

                  {/* Title - Now clickable */}
                  <h3
                    className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 cursor-pointer hover:text-yellow-600 transition-colors duration-300"
                    onClick={() => handleServiceClick(service.path)}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Service Count */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium text-slate-500">
                      {service.subitems.length} Specialized Services
                    </span>
                    <div
                      className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-yellow-100 transition-colors duration-300 cursor-pointer"
                      onClick={() => handleServiceClick(service.path)}
                    >
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-yellow-600 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>

                  {/* Hover Overlay with Services */}
                  <div
                    className={`absolute inset-0 bg-white rounded-2xl p-8 transition-all duration-500 ${
                      hoveredService === index
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }`}
                  >
                    <div className="h-full flex flex-col">
                      <div className="flex items-center mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center text-white mr-4">
                          {service.icon}
                        </div>
                        <h4
                          className="text-xl font-bold text-slate-800 cursor-pointer hover:text-yellow-600 transition-colors duration-300"
                          onClick={() => handleServiceClick(service.path)}
                        >
                          {service.title}
                        </h4>
                      </div>

                      <div className="flex-1 overflow-y-auto">
                        <div className="space-y-3">
                          {service.subitems.map((subitem, subIndex) => (
                            <div
                              key={subIndex}
                              className="flex items-center group/item cursor-pointer p-2 rounded-lg hover:bg-yellow-50 transition-colors duration-200"
                              onClick={() => handleSubitemClick(subitem.path)}
                            >
                              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 group-hover/item:bg-yellow-500"></div>
                              <span className="text-slate-700 font-medium group-hover/item:text-slate-900 text-sm">
                                {subitem.title}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechStacks />
      <div className="my-20 text-center container mx-auto ">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-12 mx-4">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Partner with us to leverage cutting-edge technology solutions that
            drive growth and innovation
          </p>
          <Link
            href={"contact-us"}
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-800 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Start Your Project Today
          </Link>
        </div>
      </div>
      <IndustriesGrid />
      <EnquirySection />
    </>
  );
};

export default ServicesSection;
