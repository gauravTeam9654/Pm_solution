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
      title: "Web Apps",
      path: "/web-app-development-services",
      icon: <Monitor className="w-8 h-8" />,
      description:
        "Modern, responsive web applications built with cutting-edge technologies for optimal performance and user experience.",
      features: [
        "Progressive Web Apps",
        "Single Page Applications",
        "E-commerce Solutions",
        "Dashboard Development",
      ],
    },
    {
      title: "Mobile Apps",
      path: "/mobile-app-development-services",
      icon: <Smartphone className="w-8 h-8" />,
      description:
        "Cross-platform mobile solutions that deliver native performance across iOS and Android devices.",
      features: [
        "Cross-platform Development",
        "Native Performance",
        "App Store Optimization",
        "Push Notifications",
      ],
    },
    {
      title: "Native Apps",
      path: "/native-app-development-services",
      icon: <Code className="w-8 h-8" />,
      description:
        "Platform-specific applications optimized for maximum performance and seamless integration with device features.",
      features: [
        "Hardware Integration",
        "Platform Optimization",
        "Advanced Security",
        "Offline Functionality",
      ],
    },
    {
      title: "iOS Apps",
      path: "/ios-app-development-services",
      icon: <Apple className="w-8 h-8" />,
      description:
        "Elegant iOS applications following Apple's design guidelines and leveraging the latest iOS capabilities.",
      features: [
        "Swift Development",
        "App Store Guidelines",
        "iOS Design System",
        "Core Data Integration",
      ],
    },
    {
      title: "Android Apps",
      path: "/android-app-development-services",
      icon: <Smartphone className="w-8 h-8" />,
      description:
        "Robust Android applications optimized for diverse device configurations and Android versions.",
      features: [
        "Kotlin Development",
        "Material Design",
        "Google Play Store",
        "Firebase Integration",
      ],
    },
    {
      title: "React Native",
      path: "/react-native-app-development-services",
      icon: <Zap className="w-8 h-8" />,
      description:
        "Efficient cross-platform development using React Native for faster time-to-market and code reusability.",
      features: [
        "Code Sharing",
        "Hot Reloading",
        "Third-party Libraries",
        "Performance Optimization",
      ],
    },
    {
      title: "Flutter Apps",
      path: "/flutter-app-development-services",
      icon: <Zap className="w-8 h-8" />,
      description:
        "Beautiful, natively compiled applications using Google's Flutter framework with stunning UI components.",
      features: [
        "Single Codebase",
        "Custom Widgets",
        "Fast Development",
        "60fps Performance",
      ],
    },
    {
      title: "Wearable Apps",
      path: "/wearable-app-development",
      icon: <Watch className="w-8 h-8" />,
      description:
        "Innovative wearable applications for smartwatches and IoT devices with intuitive micro-interactions.",
      features: [
        "Health Integration",
        "Voice Commands",
        "Gesture Control",
        "Battery Optimization",
      ],
    },
    {
      title: "Top App Dev India",
      path: "/top-app-development-company-in-india",
      icon: <Trophy className="w-8 h-8" />,
      description:
        "Leading app development services in India with proven expertise and successful project deliveries.",
      features: [
        "Certified Developers",
        "Agile Methodology",
        "24/7 Support",
        "Quality Assurance",
      ],
    },
    {
      title: "App Maintenance",
      path: "/app-maintenance-services",
      icon: <Settings className="w-8 h-8" />,
      description:
        "Comprehensive app maintenance and support services to ensure optimal performance and security.",
      features: [
        "Bug Fixes",
        "Performance Monitoring",
        "Security Updates",
        "Feature Enhancements",
      ],
    },
    {
      title: "UI/UX Design",
      path: "/ui-ux-design-services",
      icon: <Palette className="w-8 h-8" />,
      description:
        "User-centered design solutions that create engaging and intuitive digital experiences.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Design Systems",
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
          { text: "App Management Services", onClick: null },
        ]}
        title="App Management Services"
        description="Elevate your applications with KatchinTech's comprehensive app management services, ensuring seamless performance, security, and continuous improvement."
        ctaText="Explore App Management Solutions"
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
