"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const solutions = [
    {
      title: "Spring Boot for Rapid Backend Development",
      description:
        "Use Spring Boot to simplify backend development with auto-configuration and production-ready features.",
      features: [
        "Create RESTful APIs quickly",
        "Integrate easily with databases and security",
        "Minimize boilerplate code",
      ],
    },
    {
      title: "Secure Apps with Spring Security",
      description:
        "Implement powerful and customizable authentication and authorization mechanisms.",
      features: [
        "Role-based access control",
        "Integration with JWT and OAuth2",
        "Secure endpoints effortlessly",
      ],
    },
    {
      title: "Database Access with JPA & Hibernate",
      description:
        "Leverage JPA with Hibernate ORM for efficient and object-oriented data persistence.",
      features: [
        "Reduce boilerplate SQL",
        "Support for multiple relational databases",
        "Advanced querying with JPQL and Criteria API",
      ],
    },
    {
      title: "Build Scalable Microservices with Spring Cloud",
      description:
        "Use Spring Cloud to develop distributed systems with service discovery, load balancing, and fault tolerance.",
      features: [
        "Decentralized microservice architecture",
        "Integrate Eureka, Zuul, and Ribbon",
        "Centralized configuration and monitoring",
      ],
    },
    {
      title: "Unit & Integration Testing with JUnit",
      description:
        "Ensure robust applications with comprehensive unit and integration testing.",
      features: [
        "Automated test suites",
        "Mocking and assertions",
        "Improved code reliability",
      ],
    },
    {
      title: "Build Automation with Maven & Gradle",
      description:
        "Manage project dependencies, builds, and deployments using Maven or Gradle.",
      features: [
        "Streamlined build lifecycle",
        "Dependency management",
        "Customizable build scripts",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189225/javatecg_olwwpi.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "Java Tech Stack", path: null },
        ]}
        title="Java Tech Stack"
        description="Explore Java’s robust ecosystem for building scalable, secure, and high-performance backend systems with Spring Boot, JPA, and microservices architecture."
        ctaText="Discover Java Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Java CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="Java Technologies"
        description="Java offers a mature and powerful ecosystem for enterprise-grade application development."
        services={[
          {
            title: "Spring Boot Framework",
            description:
              "Simplify Java application development with auto-configuration and embedded servers.",
            benefits: [
              "Faster development cycles",
              "Standalone applications",
              "Easy API development",
            ],
          },
          {
            title: "Hibernate ORM Integration",
            description:
              "Map Java objects to relational database tables for efficient data management.",
            benefits: [
              "Avoid writing complex SQL",
              "Support for lazy loading and caching",
              "Database-agnostic development",
            ],
          },
          {
            title: "RESTful Web Services",
            description:
              "Create scalable APIs using Spring Web MVC and REST controllers.",
            benefits: [
              "Clean and structured API design",
              "JSON and XML support",
              "Built-in error handling",
            ],
          },
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Java Development Services"
          description="Build secure, scalable, and high-performance applications with expert Java development tailored to meet your enterprise needs."
        />
      </div>

      <SolutionsShowcase
        title="Java-Powered Use Cases"
        subtitle="Learn how Java empowers secure, reliable, and scalable systems in modern enterprise applications."
        solutions={solutions}
      />

      <CallToAction
        title="Unlock Java’s Full Potential"
        description="Leverage the power of Spring Boot, JPA, and Java’s mature ecosystem to build enterprise-ready applications."
        buttonText="Explore Java Tools"
        backgroundGradient="from-yellow-700 to-yellow-900"
        buttonBgColor="bg-orange-400"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-orange-300"
        onButtonClick={() => alert("Java CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
