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
      title: "Reusable UI with Component Libraries",
      description:
        "Leverage component libraries like Material UI and Tailwind CSS to rapidly build consistent and responsive user interfaces.",
      features: [
        "Speed up development with prebuilt components",
        "Ensure responsive design across devices",
        "Maintain consistent design system",
      ],
    },
    {
      title: "SPA Development with React Router",
      description:
        "Create seamless single-page applications with dynamic routing using React Router.",
      features: [
        "Build multi-page experiences without reloads",
        "Improve UX with smooth transitions",
        "Integrate route guards and layouts",
      ],
    },
    {
      title: "State Management with Redux Toolkit",
      description:
        "Handle complex application states efficiently using Redux Toolkit and context APIs.",
      features: [
        "Manage global state with ease",
        "Use slices and async thunks for logic",
        "Enable predictable state changes",
      ],
    },
    {
      title: "SEO Optimization with Next.js",
      description:
        "Build high-performance, SEO-friendly applications using server-side rendering and static site generation.",
      features: [
        "Improve visibility on search engines",
        "Optimize initial page load",
        "Combine frontend and backend seamlessly",
      ],
    },
    {
      title: "UI Animations with Framer Motion",
      description:
        "Enhance user experience through smooth animations and transitions with Framer Motion.",
      features: [
        "Create beautiful entry/exit animations",
        "Animate gestures and layout changes",
        "Improve UX through motion design",
      ],
    },
    {
      title: "Forms and Validation with React Hook Form",
      description:
        "Simplify form handling and validation using React Hook Form with minimal boilerplate.",
      features: [
        "Improve performance with uncontrolled inputs",
        "Easily integrate with validation libraries like Yup",
        "Reduce code complexity",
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
          { text: "React Tech Stack", path: null },
        ]}
        title="React Tech Stack"
        description="Explore the power of React for creating fast, interactive web apps with component-driven architecture, state management, and modern tooling."
        ctaText="Discover React Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("React CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="React Technologies"
        description="React's ecosystem enables scalable and performant frontend development using modern tools and patterns."
        services={[
          {
            title: "Component-Based Architecture",
            description:
              "Break down UI into reusable components for easier maintenance and scalability.",
            benefits: [
              "Promote modular code structure",
              "Encourage UI consistency",
              "Simplify updates and testing",
            ],
          },
          {
            title: "Next.js for Fullstack Development",
            description:
              "Build server-rendered and statically generated apps with Next.js for performance and SEO.",
            benefits: [
              "Improve load times and SEO",
              "Simplify routing and deployment",
              "Leverage built-in API routes",
            ],
          },
          {
            title: "Animations with Framer Motion",
            description:
              "Add smooth, interactive animations to your React apps for an enhanced user experience.",
            benefits: [
              "Create dynamic UI transitions",
              "Animate layout changes and gestures",
              "Boost user engagement with micro-interactions",
            ],
          },
        ]}
      />

      <TechStacks />

      <SolutionsShowcase
        title="React-Powered Use Cases"
        subtitle="Discover how React and its ecosystem enable powerful, scalable solutions in modern web development."
        solutions={solutions}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="React JS Development Services"
          description="Build dynamic, responsive, and high-performance web applications with expert React JS development tailored to your business needs."
        />
      </div>

      <EnquirySection />
    </div>
  );
};

export default page;
