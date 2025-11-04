"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import TechStacks from "@/components/ui/TechStacks";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  const solutions = [
    {
      title: "NoSQL Database with MongoDB",
      description:
        "Utilize MongoDB for scalable, schema-less data storage that integrates seamlessly with Node.js.",
      features: [
        "JSON-like document structure",
        "Horizontal scalability",
        "Powerful querying with aggregation",
      ],
    },
    {
      title: "API Development with Express.js",
      description:
        "Design fast and robust RESTful APIs with Express.js for smooth backend operations.",
      features: [
        "Simplified routing and middleware support",
        "Efficient request handling",
        "Easy integration with databases",
      ],
    },
    {
      title: "Frontend with Angular",
      description:
        "Create structured, high-performance web applications using Angular's component-driven architecture.",
      features: [
        "Two-way data binding",
        "Built-in dependency injection",
        "Comprehensive CLI for scaffolding",
      ],
    },
    {
      title: "Backend with Node.js",
      description:
        "Use Node.js to build fast, event-driven server applications using a non-blocking architecture.",
      features: [
        "Asynchronous I/O handling",
        "Seamless JavaScript integration",
        "Supports large-scale applications",
      ],
    },
    {
      title: "Authentication with JWT",
      description:
        "Secure your applications using JSON Web Tokens for stateless authentication across Angular and Express.",
      features: [
        "Secure user authentication",
        "Session management with tokens",
        "Middleware integration for route protection",
      ],
    },
    {
      title: "State Management with RxJS & Services",
      description:
        "Manage application state effectively in Angular using RxJS and service-based architecture.",
      features: [
        "Reactive programming with observables",
        "Service injection for shared state",
        "Real-time UI updates",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189225/reacttech_xvc201.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "MEAN Stack Tech Stack", path: null },
        ]}
        title="MEAN Stack Tech Stack"
        description="Harness the power of the MEAN stack (MongoDB, Express.js, Angular, Node.js) to build robust, fullstack, and modern web applications with JavaScript."
        ctaText="Discover MEAN Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("MEAN CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="MEAN Stack Technologies"
        description="The MEAN stack is a powerful combination for building fast, scalable, and maintainable web applications using full JavaScript-based technologies."
        services={[
          {
            title: "Fullstack JavaScript Development",
            description:
              "Develop frontend and backend entirely with JavaScript using Angular, Node.js, and Express.js.",
            benefits: [
              "Unified development environment",
              "Faster development and deployment",
              "Simplified code sharing between client and server",
            ],
          },
          {
            title: "MongoDB for Flexible Data Handling",
            description:
              "Use MongoDB to efficiently manage and store JSON-based documents with high scalability.",
            benefits: [
              "Flexible schema structure",
              "Horizontal scaling capabilities",
              "High-performance querying",
            ],
          },
          {
            title: "Angular for Scalable Frontends",
            description:
              "Leverage Angular to create modular, reusable, and dynamic web interfaces with rich user experiences.",
            benefits: [
              "Component-based architecture",
              "Powerful forms and validation",
              "Built-in routing and HTTP modules",
            ],
          },
        ]}
      />

      <TechStacks />

      <SolutionsShowcase
        title="MEAN-Powered Use Cases"
        subtitle="Explore how the MEAN stack supports full-featured and enterprise-grade web application development."
        solutions={solutions}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="MEAN Stack Development Services"
          description="Deliver full-stack JavaScript applications with scalable, efficient, and robust MEAN stack development tailored to your business goals."
        />
      </div>

      <EnquirySection />
    </div>
  );
};

export default page;
