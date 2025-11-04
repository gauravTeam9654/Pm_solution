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
        "Leverage MongoDB for flexible, scalable, and schema-less data storage in MERN applications.",
      features: [
        "Store and retrieve JSON-like documents",
        "Scale horizontally with ease",
        "Support complex queries and aggregations",
      ],
    },
    {
      title: "API Development with Express.js",
      description:
        "Build robust and scalable RESTful APIs using Express.js for seamless backend communication.",
      features: [
        "Create lightweight and fast APIs",
        "Integrate with React frontend",
        "Handle middleware for authentication and logging",
      ],
    },
    {
      title: "Frontend with React",
      description:
        "Develop dynamic, component-based user interfaces with React for a seamless user experience.",
      features: [
        "Build reusable UI components",
        "Enable fast rendering with virtual DOM",
        "Support state management with hooks",
      ],
    },
    {
      title: "Backend with Node.js",
      description:
        "Create high-performance server-side applications using Node.js for asynchronous, event-driven architecture.",
      features: [
        "Handle high concurrency with non-blocking I/O",
        "Integrate with MongoDB and Express.js",
        "Deploy scalable backend services",
      ],
    },
    {
      title: "Authentication with JWT",
      description:
        "Implement secure user authentication and authorization using JSON Web Tokens in the MERN stack.",
      features: [
        "Secure APIs with token-based authentication",
        "Manage user sessions effectively",
        "Integrate with Express.js middleware",
      ],
    },
    {
      title: "State Management with Redux",
      description:
        "Manage complex application states efficiently using Redux for predictable state management in React.",
      features: [
        "Centralize application state",
        "Simplify debugging with Redux DevTools",
        "Handle asynchronous actions with thunks",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189224/nodejstech_tpwsbd.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "MERN Stack Tech Stack", path: null },
        ]}
        title="MERN Stack Tech Stack"
        description="Explore the power of the MERN stack (MongoDB, Express.js, React, Node.js) for building fullstack, scalable, and modern web applications with JavaScript."
        ctaText="Discover MERN Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("MERN CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="MERN Stack Technologies"
        description="The MERN stack enables end-to-end JavaScript development for building fast, scalable, and modern web applications with a unified tech stack."
        services={[
          {
            title: "Fullstack JavaScript Development",
            description:
              "Build both frontend and backend with JavaScript using React, Node.js, and Express.js for a cohesive development experience.",
            benefits: [
              "Unify tech stack with JavaScript",
              "Streamline development workflows",
              "Enable rapid prototyping and deployment",
            ],
          },
          {
            title: "MongoDB for Data Management",
            description:
              "Use MongoDB to store and manage data with flexibility and scalability for modern applications.",
            benefits: [
              "Handle unstructured data efficiently",
              "Support high scalability",
              "Integrate seamlessly with Node.js",
            ],
          },
          {
            title: "React for Dynamic UIs",
            description:
              "Create interactive and responsive user interfaces with React’s component-based architecture.",
            benefits: [
              "Build reusable components",
              "Enhance UX with fast rendering",
              "Support modern JavaScript features",
            ],
          },
        ]}
      />

      <TechStacks />

      <SolutionsShowcase
        title="MERN-Powered Use Cases"
        subtitle="Discover how the MERN stack enables powerful, fullstack solutions for modern web development."
        solutions={solutions}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="MERN Stack Development Services"
          description="Build modern, scalable, and high-performance web applications using the powerful MERN stack tailored to your unique business needs."
        />
      </div>

      <EnquirySection />
    </div>
  );
};

export default page;
