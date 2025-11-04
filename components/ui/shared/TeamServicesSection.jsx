"use client";
import React, { useState } from "react";
import {
  Code,
  Globe,
  Smartphone,
  Server,
  Database,
  Cloud,
  Zap,
  Shield,
  Palette,
  Search,
} from "lucide-react";

const TeamServicesSection = () => {
  const serviceThemes = {
    "web-development": {
      title: "Web Development",
      description: "Complete web solutions from frontend to backend",
      color: "from-blue-600 to-blue-700",
      icon: Globe,
      services: [
        {
          name: "Frontend Development",
          description:
            "Modern React, Vue.js, Angular applications with responsive design",
          icon: Code,
          technologies: [
            "React",
            "Vue.js",
            "Angular",
            "TypeScript",
            "Tailwind CSS",
          ],
        },
        {
          name: "Backend Development",
          description: "Scalable server-side solutions and API development",
          icon: Server,
          technologies: ["Node.js", "Python", "PHP", "Java", "Express.js"],
        },
        {
          name: "Full Stack Solutions",
          description: "Complete web applications with modern tech stacks",
          icon: Database,
          technologies: ["MERN", "MEAN", "Django", "Laravel", "Next.js"],
        },
        {
          name: "E-commerce Development",
          description: "Custom online stores and marketplace solutions",
          icon: Globe,
          technologies: [
            "Shopify",
            "WooCommerce",
            "Magento",
            "Custom Solutions",
          ],
        },
      ],
    },
    "mobile-development": {
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications",
      color: "from-emerald-600 to-emerald-700",
      icon: Smartphone,
      services: [
        {
          name: "Cross-Platform Apps",
          description:
            "Build once, deploy everywhere with React Native & Flutter",
          icon: Smartphone,
          technologies: ["React Native", "Flutter", "Ionic", "Xamarin"],
        },
        {
          name: "Native iOS Development",
          description: "High-performance native iOS applications",
          icon: Smartphone,
          technologies: ["Swift", "Objective-C", "SwiftUI", "UIKit"],
        },
        {
          name: "Native Android Development",
          description: "Native Android apps with modern architecture",
          icon: Smartphone,
          technologies: ["Kotlin", "Java", "Jetpack Compose", "Android SDK"],
        },
        {
          name: "Progressive Web Apps",
          description: "Web apps that feel like native mobile applications",
          icon: Globe,
          technologies: ["PWA", "Service Workers", "Web App Manifest"],
        },
      ],
    },
    "cloud-devops": {
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure and deployment solutions",
      color: "from-purple-600 to-purple-700",
      icon: Cloud,
      services: [
        {
          name: "Cloud Architecture",
          description: "Design and implement scalable cloud solutions",
          icon: Cloud,
          technologies: ["AWS", "Azure", "Google Cloud", "DigitalOcean"],
        },
        {
          name: "DevOps & CI/CD",
          description: "Automated deployment pipelines and infrastructure",
          icon: Zap,
          technologies: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions"],
        },
        {
          name: "Database Management",
          description: "Database design, optimization, and management",
          icon: Database,
          technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
        },
        {
          name: "Security & Monitoring",
          description: "Application security and performance monitoring",
          icon: Shield,
          technologies: [
            "SSL/TLS",
            "OAuth",
            "Monitoring Tools",
            "Security Audits",
          ],
        },
      ],
    },
    "design-ui-ux": {
      title: "Design & UI/UX",
      description: "Beautiful and functional user experiences",
      color: "from-orange-600 to-orange-700",
      icon: Palette,
      services: [
        {
          name: "UI/UX Design",
          description: "User-centered design for web and mobile applications",
          icon: Palette,
          technologies: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
        },
        {
          name: "Brand Identity",
          description: "Complete brand identity and visual design systems",
          icon: Palette,
          technologies: ["Logo Design", "Brand Guidelines", "Color Systems"],
        },
        {
          name: "Design Systems",
          description: "Scalable design systems and component libraries",
          icon: Code,
          technologies: ["Storybook", "Design Tokens", "Component Libraries"],
        },
        {
          name: "User Research",
          description: "User testing, analytics, and conversion optimization",
          icon: Search,
          technologies: ["User Testing", "Analytics", "A/B Testing"],
        },
      ],
    },
  };

  const [selectedTheme, setSelectedTheme] = useState("web-development");
  const [hoveredService, setHoveredService] = useState(null);

  const currentTheme = serviceThemes[selectedTheme];
  const IconComponent = currentTheme.icon;

  return (
    <div className="bg-main  py-16 px-4">
      <div className="container mx-auto shadow-sm lg:px-4 py-4 border-2 rounded-2xl border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Our{" "}
            <span
              className={`bg-gradient-to-r ${currentTheme.color} bg-clip-text text-transparent`}
            >
              Services
            </span>
          </h1>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.entries(serviceThemes).map(([key, theme]) => {
            const ThemeIcon = theme.icon;
            return (
              <button
                key={key}
                onClick={() => setSelectedTheme(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedTheme === key
                    ? `bg-gradient-to-r ${theme.color} text-white shadow-md`
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <ThemeIcon size={16} />
                <span>{theme.title}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`bg-gradient-to-r ${currentTheme.color} rounded-lg p-6 mb-8 text-center`}
        >
          <div className="flex justify-center items-center gap-3 mb-2">
            <IconComponent size={28} className="text-white" />
            <h2 className="text-2xl font-bold text-white">
              {currentTheme.title}
            </h2>
          </div>
          <p className="text-white/90 text-base">{currentTheme.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {currentTheme.services.map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                className={`bg-white rounded-lg p-5 border transition-all duration-300 ${
                  hoveredService === index
                    ? "shadow-lg border-blue-300 transform translate-y-1"
                    : "shadow-sm border-gray-200 hover:shadow-md"
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className={`p-2 rounded-md bg-gradient-to-r ${currentTheme.color} flex-shrink-0`}
                  >
                    <ServiceIcon size={18} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Ready to Get Started?
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Let's discuss your project requirements and create the perfect
            solution for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              className={`px-6 py-2 bg-gradient-to-r ${currentTheme.color} text-white font-medium rounded-md hover:shadow-md transition-all duration-200 text-sm`}
            >
              Get Quote
            </button>
            <button className="px-6 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 text-sm">
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamServicesSection;
