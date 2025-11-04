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
      title: "Rapid Development with Active Record",
      description:
        "Leverage Active Record to simplify database interactions with an intuitive ORM for Ruby on Rails.",
      features: [
        "Streamline CRUD operations",
        "Support complex associations",
        "Enable database migrations with ease",
      ],
    },
    {
      title: "Real-Time Features with Action Cable",
      description:
        "Build real-time, interactive applications using Action Cable for WebSocket integration.",
      features: [
        "Enable live updates and notifications",
        "Support chat and real-time dashboards",
        "Seamless integration with Rails",
      ],
    },
    {
      title: "API Development with Rails API",
      description:
        "Create robust, scalable APIs using Rails API mode for modern web and mobile applications.",
      features: [
        "Build RESTful APIs quickly",
        "Integrate with frontend frameworks",
        "Optimize for performance",
      ],
    },
    {
      title: "SEO Optimization with Server-Side Rendering",
      description:
        "Improve search engine visibility using Rails’ server-side rendering with ERB or Haml templates.",
      features: [
        "Enhance SEO with pre-rendered content",
        "Optimize page load times",
        "Support dynamic content generation",
      ],
    },
    {
      title: "Authentication with Devise",
      description:
        "Implement secure user authentication and authorization using the Devise gem for Rails.",
      features: [
        "Simplify user management",
        "Support multiple authentication strategies",
        "Ensure secure sessions and tokens",
      ],
    },
    {
      title: "Forms and Validation with Rails Forms",
      description:
        "Simplify form handling and validation using Rails’ built-in form helpers and Active Model validations.",
      features: [
        "Reduce boilerplate with form builders",
        "Enforce data integrity with validations",
        "Streamline user input processing",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189226/rubytech_czx2iu.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "Ruby on Rails Tech Stack", path: null },
        ]}
        title="Ruby on Rails Tech Stack"
        description="Explore the power of Ruby on Rails for building robust, scalable web applications with rapid development, convention over configuration, and a rich ecosystem."
        ctaText="Discover Rails Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Rails CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="Rails Technologies"
        description="Ruby on Rails’ ecosystem enables rapid and scalable web development using convention-driven patterns, powerful ORMs, and modern tools."
        services={[
          {
            title: "MVC Architecture",
            description:
              "Leverage Rails’ Model-View-Controller architecture for organized and maintainable codebases.",
            benefits: [
              "Promote separation of concerns",
              "Simplify code maintenance",
              "Enable scalable application design",
            ],
          },
          {
            title: "Fullstack Development with Rails",
            description:
              "Build fullstack applications with Rails’ integrated backend and frontend rendering capabilities.",
            benefits: [
              "Streamline development with one framework",
              "Support server-side rendering",
              "Integrate with frontend libraries",
            ],
          },
          {
            title: "Real-Time Features with Action Cable",
            description:
              "Add real-time interactivity to your Rails apps using Action Cable for WebSocket communication.",
            benefits: [
              "Enable live updates and notifications",
              "Support real-time user interactions",
              "Enhance user engagement",
            ],
          },
        ]}
      />

      <TechStacks />

      <SolutionsShowcase
        title="Rails-Powered Use Cases"
        subtitle="Discover how Ruby on Rails and its ecosystem enable rapid, scalable solutions for modern web development."
        solutions={solutions}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Ruby on Rails Development Services"
          description="Develop scalable, maintainable, and high-performance web applications quickly with expert Ruby on Rails development solutions."
        />
      </div>

      <EnquirySection />
    </div>
  );
};

export default page;
