"use client";
import React, { useState } from "react";
import Link from "next/link";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  ArrowRight,
  Code,
  Shield,
  Zap,
  Link2,
  BookOpen,
  Database,
} from "lucide-react";

const Page = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Blockchain Development",
      path: "/blockchain-development-services",
      icon: <Database className="w-8 h-8" />,
      description:
        "Secure, scalable blockchain solutions tailored to your business needs, leveraging cutting-edge protocols.",
      features: [
        "Public & Private Blockchains",
        "Consensus Mechanisms",
        "Scalable Architectures",
        "Interoperability",
      ],
    },
    {
      title: "DeFi Development",
      path: "/defi-development-services",
      icon: <Zap className="w-8 h-8" />,
      description:
        "Decentralized finance solutions for lending, borrowing, and trading, built with robust smart contracts.",
      features: [
        "Lending Platforms",
        "Yield Farming",
        "Liquidity Pools",
        "Tokenization",
      ],
    },
    {
      title: "DEX Development",
      path: "/decentralized-exchange-development-services",
      icon: <Link2 className="w-8 h-8" />,
      description:
        "Decentralized exchange platforms with high liquidity, security, and user-friendly interfaces.",
      features: [
        "Order Book & AMM",
        "Wallet Integration",
        "Multi-Chain Support",
        "Liquidity Aggregation",
      ],
    },
    {
      title: "Custom Blockchain",
      path: "/custom-blockchain-development-services",
      icon: <Code className="w-8 h-8" />,
      description:
        "Bespoke blockchain networks designed to meet unique business requirements with high performance.",
      features: [
        "Custom Consensus",
        "Private Networks",
        "Permissioned Access",
        "Scalability Solutions",
      ],
    },
    {
      title: "Smart Contracts",
      path: "/smart-contracts-development-services",
      icon: <Shield className="w-8 h-8" />,
      description:
        "Secure, audited smart contracts to automate processes and ensure trustless transactions.",
      features: [
        "Solidity & Vyper",
        "Formal Verification",
        "Security Audits",
        "Custom Logic",
      ],
    },
    {
      title: "Blockchain Consulting",
      path: "/blockchain-consulting-services",
      icon: <BookOpen className="w-8 h-8" />,
      description:
        "Expert guidance to implement blockchain strategies, optimize processes, and drive innovation.",
      features: [
        "Feasibility Analysis",
        "Architecture Design",
        "Tokenomics Consulting",
        "Regulatory Compliance",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-main">
      <DynamicHero
        backgroundImage="https://img.freepik.com/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010125.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Services",
            onClick: () => console.log("Services clicked"),
          },
          { text: "Blockchain Services", onClick: null },
        ]}
        title="Blockchain Services"
        description="Transform your business with KatchinTech's blockchain solutions, offering secure, decentralized, and innovative technologies for the future."
        ctaText="Explore Blockchain Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Blockchain Services CTA clicked")}
        showTestimonial={false}
      />

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border-t-4 border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              style={{
                borderImage: "linear-gradient(to right, #facc15, #f97316) 1",
                borderTopStyle: "solid",
              }}
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-yellow-100 rounded-xl text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-yellow-600 transition-colors duration-300">
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.slice(0, 2).map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full group-hover:bg-yellow-50 group-hover:text-yellow-600 transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Link
                  href={service.path}
                  className="text-yellow-500 transition-colors duration-300 font-bold underline inline-block text-center"
                >
                  Know More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EnquirySection />
    </div>
  );
};

export default Page;
