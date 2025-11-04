"use client";
import React, { useState } from "react";
import Link from "next/link";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  ArrowRight,
  Code,
  Smartphone,
  Monitor,
  Apple,
  Zap,
  Watch,
  Trophy,
  Settings,
  Palette,
} from "lucide-react";

const Page = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "React",
      path: "/react-js-development-services",
      //   icon: <Code className="w-8 h-8" />,
      description:
        "Build fast, scalable user interfaces with React — a powerful library for creating interactive web applications.",
      features: [
        "Component-based Architecture",
        "Virtual DOM",
        "React Hooks",
        "SSR with Next.js",
      ],
    },
    {
      title: "Node.js",
      path: "/node-js-development-services",
      //   icon: <Terminal className="w-8 h-8" />,
      description:
        "Scalable backend solutions built with Node.js for fast, real-time applications using non-blocking I/O.",
      features: [
        "Asynchronous Programming",
        "Express.js Integration",
        "Real-time APIs",
        "Event-driven Architecture",
      ],
    },
    {
      title: "Angular JS",
      path: "/angular-js-development-services",
      //   icon: <Braces className="w-8 h-8" />,
      description:
        "Robust and scalable single-page applications powered by Angular’s two-way data binding and modularity.",
      features: [
        "MVVM Pattern",
        "Two-way Data Binding",
        "TypeScript Support",
        "Component-based UI",
      ],
    },
    {
      title: "Ruby on Rails",
      path: "/ruby-on-rails-development-services",
      //   icon: <Flame className="w-8 h-8" />,
      description:
        "Rapid web development with Ruby on Rails using convention over configuration and clean MVC architecture.",
      features: [
        "Convention over Configuration",
        "Scaffold Generators",
        "ActiveRecord ORM",
        "RESTful APIs",
      ],
    },
    {
      title: "MEAN Stack",
      path: "/meanstack-development-services",
      //   icon: <Infinity className="w-8 h-8" />,
      description:
        "Full-stack development using MEAN — MongoDB, Express.js, Angular, and Node.js for powerful applications.",
      features: [
        "JavaScript End-to-End",
        "Scalable Backend",
        "Flexible Frontend",
        "NoSQL Database",
      ],
    },
    {
      title: "MERN Stack",
      path: "/mern-stack-development-services",
      //   icon: <Zap className="w-8 h-8" />,
      description:
        "End-to-end web app development using MongoDB, Express, React, and Node.js for robust and modern apps.",
      features: [
        "Modular Codebase",
        "React UI",
        "MongoDB Integration",
        "API Layer with Express",
      ],
    },
    {
      title: "Python",
      path: "/python-development-services",
      //   icon: <Bot className="w-8 h-8" />,
      description:
        "Versatile development with Python for web, automation, and data-driven applications using Django and Flask.",
      features: [
        "Django & Flask",
        "Data Analysis Tools",
        "Machine Learning Ready",
        "REST APIs",
      ],
    },
    {
      title: "Java",
      path: "/java-development-services",
      //   icon: <Settings className="w-8 h-8" />,
      description:
        "Enterprise-grade application development using Java’s strong OOP principles and powerful frameworks.",
      features: [
        "Spring Boot",
        "Multi-threading",
        "Secure Architecture",
        "Cross-platform Deployment",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-main">
      <DynamicHero
        backgroundImage="https://img.freepik.com/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010125.jpg?ga=GA1.1.1644402322.1744961291&semt=ais_items_boosted&w=740"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "App Management Services", onClick: null },
        ]}
        title="End-to-End Application Development & Management"
        description="Harness the power of modern frameworks like React, Node.js, Angular, and more to build, scale, and manage enterprise-grade web applications. From front-end brilliance to backend efficiency — we deliver full-stack solutions tailored for performance and security."
        ctaText="Discover Our Full Stack Expertise"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("App Management Services CTA clicked")}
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
                  {/* <div className="p-3 bg-yellow-100 rounded-xl text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div> */}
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
                  className=" text-yellow-500   transition-colors duration-300 font-bold underline  inline-block text-center"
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
