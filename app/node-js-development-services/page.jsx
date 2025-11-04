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
      title: "API Development with Express.js",
      description:
        "Use Express.js to build fast and scalable RESTful APIs with minimal setup and powerful middleware support.",
      features: [
        "Lightweight and fast web framework",
        "Flexible routing and middleware",
        "Ideal for microservice architecture",
      ],
    },
    {
      title: "Real-Time Apps with Socket.IO",
      description:
        "Enable bi-directional, event-based communication for real-time apps like chats and dashboards.",
      features: [
        "Real-time data transmission",
        "Support for WebSockets and fallbacks",
        "Great for collaborative apps",
      ],
    },
    {
      title: "Authentication with Passport.js",
      description:
        "Secure your application with robust authentication strategies using Passport.js.",
      features: [
        "Support for OAuth, JWT, and local login",
        "Middleware integration",
        "Flexible authentication workflows",
      ],
    },
    {
      title: "Backend Integration with MongoDB",
      description:
        "Combine Node.js with MongoDB and Mongoose for efficient, scalable data handling.",
      features: [
        "NoSQL flexibility for rapid development",
        "Schema validation with Mongoose",
        "Asynchronous data access",
      ],
    },
    {
      title: "Task Scheduling with Node Cron",
      description:
        "Automate backend tasks using scheduled jobs with packages like node-cron.",
      features: [
        "Schedule periodic operations",
        "Automate emails, reports, cleanups",
        "Simple cron syntax support",
      ],
    },
    {
      title: "Performance Optimization with Clustering",
      description:
        "Utilize multi-core systems by clustering Node.js processes for better performance.",
      features: [
        "Leverage system cores efficiently",
        "Improve app scalability",
        "Reduce request response time",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189224/nodejstech_tpwsbd.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "Node.js Tech Stack", path: null },
        ]}
        title="Node.js Tech Stack"
        description="Explore how Node.js enables fast, scalable backend development with powerful libraries and real-time capabilities."
        ctaText="Discover Node.js Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Node.js CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="Node.js Technologies"
        description="Node.js empowers developers to create efficient, scalable backend services using JavaScript across the stack."
        services={[
          {
            title: "Express.js Framework",
            description:
              "Build high-performance APIs and web applications with the most popular Node.js framework.",
            benefits: [
              "Minimal and flexible structure",
              "Powerful routing system",
              "Middleware-driven architecture",
            ],
          },
          {
            title: "Database Integration",
            description:
              "Seamlessly connect with databases like MongoDB and PostgreSQL for dynamic data handling.",
            benefits: [
              "Support for various database types",
              "ORM/ODM support (e.g., Mongoose, Sequelize)",
              "Asynchronous data queries",
            ],
          },
          {
            title: "Real-Time Communication",
            description:
              "Enable instant messaging and updates using technologies like WebSocket and Socket.IO.",
            benefits: [
              "Live updates for users",
              "Real-time collaboration tools",
              "Reduced server load with event-based communication",
            ],
          },
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Node.js Development Services"
          description="Build fast, scalable, and efficient web applications with our expert Node.js development services, tailored to meet your business needs and ensure high performance."
        />
      </div>

      <SolutionsShowcase
        title="Node.js-Powered Use Cases"
        subtitle="See how Node.js streamlines backend development for scalable web applications and real-time systems."
        solutions={solutions}
      />

      <CallToAction
        title="Unlock Node.js Efficiency"
        description="Utilize the full potential of Node.js for building fast, scalable, and maintainable backend applications."
        buttonText="Explore Node.js Tools"
        backgroundGradient="from-green-800 to-green-900"
        buttonBgColor="bg-emerald-400"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-emerald-300"
        onButtonClick={() => alert("Node.js CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
