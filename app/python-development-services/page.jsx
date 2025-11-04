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
      title: "Data Processing with NumPy",
      description:
        "Use NumPy for high-performance numerical computations in scientific research and data analysis.",
      features: [
        "Accelerate array-based calculations for research",
        "Support simulations in physics and engineering",
        "Integrate with pandas for data workflows",
      ],
    },
    {
      title: "Web Apps with Flask",
      description:
        "Build lightweight APIs and web apps for startups and rapid prototyping with Flask.",
      features: [
        "Create RESTful APIs for mobile apps",
        "Develop microservices for scalable systems",
        "Prototype web apps quickly",
      ],
    },
    {
      title: "Machine Learning with Scikit-Learn",
      description:
        "Develop predictive models for analytics in business and research using scikit-learn.",
      features: [
        "Build models for customer behavior prediction",
        "Analyze datasets for pattern recognition",
        "Optimize algorithms for real-time analytics",
      ],
    },
  ];

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749189992/pythom2_tp2eqy.avif"
        breadcrumb={[
          { text: "Home", path: "" },
          {
            text: "Technologies",
            path: "/technologies",
          },
          { text: "Python Tech Stack", path: null },
        ]}
        title="Python Tech Stack"
        description="Discover Python's tools for real-world applications like automating workflows, analyzing data, building web apps, and powering machine learning."
        ctaText="Discover Python Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Python CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="Python Technologies"
        description="Python's ecosystem powers diverse applications, from data science and web development to task automation and AI."
        services={[
          {
            title: "Data Analysis with Pandas",
            description:
              "Analyze and manipulate data for research, business insights, and reporting with pandas.",
            benefits: [
              "Process large datasets for market research",
              "Transform data for business intelligence",
              "Visualize trends for presentations",
            ],
          },
          {
            title: "Web Development with Django",
            description:
              "Create secure, scalable web applications for startups and enterprises using Django.",
            benefits: [
              "Build e-commerce platforms quickly",
              "Secure user data for online services",
              "Scale apps for growing user bases",
            ],
          },
          {
            title: "Automation with Python Scripts",
            description:
              "Automate repetitive tasks in workflows like data processing and system management.",
            benefits: [
              "Automate file processing for efficiency",
              "Integrate with cloud APIs for scalability",
              "Reduce errors in repetitive tasks",
            ],
          },
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Python Development Services"
          description="Leverage the versatility and power of Python to build robust, scalable, and efficient applications tailored to your business requirements."
        />
      </div>

      <SolutionsShowcase
        title="Python-Powered Use Cases"
        subtitle="Explore how Python's tools solve real-world problems in data processing, web development, and machine learning."
        solutions={solutions}
      />

      <CallToAction
        title="Unlock Python's Potential"
        description="Leverage Python for data analysis, web app development, automation, and AI-driven solutions."
        buttonText="Explore Python Tools"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Python CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
