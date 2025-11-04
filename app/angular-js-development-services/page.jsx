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
      title: "Reusable UI with Angular Material",
      description:
        "Leverage Angular Material to rapidly build consistent and responsive user interfaces with a robust component library.",
      features: [
        "Speed up development with prebuilt components",
        "Ensure responsive design across devices",
        "Maintain consistent design system",
      ],
    },
    {
      title: "SPA Development with Angular Router",
      description:
        "Create seamless single-page applications with dynamic routing using Angular Router.",
      features: [
        "Build multi-page experiences without reloads",
        "Improve UX with smooth transitions",
        "Integrate route guards and lazy loading",
      ],
    },
    {
      title: "State Management with NgRx",
      description:
        "Handle complex application states efficiently using NgRx for reactive state management.",
      features: [
        "Manage global state with ease",
        "Use effects and selectors for logic",
        "Enable predictable state changes",
      ],
    },
    {
      title: "SEO Optimization with Angular Universal",
      description:
        "Build high-performance, SEO-friendly applications using server-side rendering with Angular Universal.",
      features: [
        "Improve visibility on search engines",
        "Optimize initial page load",
        "Combine frontend and backend seamlessly",
      ],
    },
    {
      title: "UI Animations with Angular Animations",
      description:
        "Enhance user experience through smooth animations and transitions with Angular’s animation module.",
      features: [
        "Create beautiful entry/exit animations",
        "Animate state changes and triggers",
        "Improve UX through motion design",
      ],
    },
    {
      title: "Forms and Validation with Reactive Forms",
      description:
        "Simplify form handling and validation using Angular Reactive Forms with type-safe APIs.",
      features: [
        "Improve performance with reactive inputs",
        "Easily integrate with validators",
        "Reduce code complexity",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189225/angulartech_hiucqo.avif"
        breadcrumb={[
          { text: "Home", path: "/" },

          {
            text: "Technologies",
            path: "/technologies",
          },

          { text: "Angular Tech Stack", path: null },
        ]}
        title="Angular Tech Stack"
        description="Explore the power of Angular for creating robust, scalable web apps with component-driven architecture, reactive programming, and modern tooling."
        ctaText="Discover Angular Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Angular CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="Angular Technologies"
        description="Angular's ecosystem enables scalable and performant frontend development using TypeScript, reactive programming, and modern patterns."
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
            title: "Angular Universal for Fullstack Development",
            description:
              "Build server-rendered and statically generated apps with Angular Universal for performance and SEO.",
            benefits: [
              "Improve load times and SEO",
              "Simplify routing and deployment",
              "Leverage server-side capabilities",
            ],
          },
          {
            title: "Animations with Angular Animations",
            description:
              "Add smooth, interactive animations to your Angular apps for an enhanced user experience.",
            benefits: [
              "Create dynamic UI transitions",
              "Animate state changes and triggers",
              "Boost user engagement with micro-interactions",
            ],
          },
        ]}
      />

      <TechStacks />

      <SolutionsShowcase
        title="Angular-Powered Use Cases"
        subtitle="Discover how Angular and its ecosystem enable powerful, scalable solutions in modern web development."
        solutions={solutions}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Angular JS Development Services"
          description="Create robust, scalable, and dynamic web applications with expert Angular JS development tailored to deliver seamless user experiences."
        />
      </div>

      <EnquirySection />
    </div>
  );
};

export default page;
