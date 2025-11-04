"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Link from "next/link";
import Image from "next/image";
const page = () => {
  const enterpriseSoftwareProcesses = [
    {
      title: "Business Process Analysis",
      description:
        "We conduct a thorough analysis of your business processes, identifying inefficiencies and opportunities for software-driven optimization to align with your strategic objectives and drive operational excellence.",
    },
    {
      title: "Solution Design & Architecture",
      description:
        "Our team designs scalable, secure, and interoperable software architectures tailored to your enterprise needs, incorporating modern frameworks and cloud-native technologies for maximum efficiency.",
    },
    {
      title: "Custom Software Development",
      description:
        "We build bespoke enterprise software solutions, such as CRM, ERP, and workflow automation tools, customized to your business requirements, ensuring seamless integration and high performance.",
    },
    {
      title: "Integration & Deployment",
      description:
        "We ensure smooth integration with existing systems and third-party platforms, followed by rigorous testing and deployment to deliver reliable, enterprise-grade solutions with minimal disruption.",
    },
    {
      title: "User Training & Adoption",
      description:
        "We provide comprehensive training programs and change management support to empower your team, ensuring effective adoption of new software solutions across your organization.",
    },
    {
      title: "Continuous Support & Optimization",
      description:
        "Our ongoing support includes performance monitoring, updates, and optimization to keep your enterprise software aligned with evolving business needs and technological advancements.",
    },
  ];

  const enterpriseServices = [
    {
      title: "Custom ERP Development",
      description:
        "We develop tailored Enterprise Resource Planning (ERP) systems to streamline your business operations, integrating finance, HR, supply chain, and more, with a focus on scalability and real-time data insights.",
      icon: "M5 3v16l7-3 7 3V3H5zm2 2h10v12.586l-5-2.143-5 2.143V5z",
    },
    {
      title: "CRM Solutions",
      description:
        "Our Customer Relationship Management (CRM) solutions enhance customer engagement and sales processes, offering customizable features and seamless integration with your existing tools to drive growth.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm0 2a1 1 0 100 2 1 1 0 000-2z",
    },
    {
      title: "Cloud Migration & Integration",
      description:
        "We guide your enterprise through seamless cloud migration, leveraging platforms like AWS, Azure, and Google Cloud to ensure secure, scalable, and cost-efficient software solutions.",
      icon: "M4 4h12v12H4V4zm2 2v8h8V6H6zm2 2h4v4H8V8z",
    },
    {
      title: "Workflow Automation",
      description:
        "Automate repetitive tasks and optimize business workflows with our custom software solutions, improving efficiency, reducing errors, and enabling your team to focus on high-value activities.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm1 4h2v6h-2V6zm-2 4H7v2h2v-2z",
    },
    {
      title: "Enterprise Security Solutions",
      description:
        "Protect your enterprise with robust cybersecurity software, including identity management, data encryption, and threat detection, designed to meet compliance standards and safeguard sensitive data.",
      icon: "M10 3v14l-5-3V6l5-3zm7 3v8l-5 3V3l5 3z",
    },
    {
      title: "Data Analytics & BI Platforms",
      description:
        "Unlock actionable insights with our Business Intelligence (BI) and data analytics platforms, designed to process large datasets, generate real-time reports, and support data-driven decision-making.",
      icon: "M3 3h14v14H3V3zm2 2v10h10V5H5zm2 2h6v6H7V7z",
    },
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1751100633/ERP_ukijqf.webp"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Enterprise Software Services", onClick: null },
        ]}
        title="Enterprise Software Services"
        description="Empower your organization with our custom enterprise software solutions. From ERP and CRM systems to cloud migration and analytics platforms, we deliver scalable, secure, and innovative software tailored to your business needs."
        ctaText="Transform Your Enterprise Today"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Enterprise Software CTA clicked")}
      />

      <section className="bg-subtle flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:w-1/2">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750679530/vecteezy_enterprise-resource-planning-erp-isometric-flat-3d_21272444_uaa92m.webp"
            alt="Enterprise Software Solutions"
            className="w-auto h-[100%] lg:h-[750px] object-cover"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            // sizes="(max-width: 1024px) 100vw, 800px"
            srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750679530/vecteezy_enterprise-resource-planning-erp-isometric-flat-3d_21272444_uaa92m.webp 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750679530/vecteezy_enterprise-resource-planning-erp-isometric-flat-3d_21272444_uaa92m.webp 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750679530/vecteezy_enterprise-resource-planning-erp-isometric-flat-3d_21272444_uaa92m.webp 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        <div className="lg:w-1/2 px-4 py-4">
          <h2 className="text-5xl font-bold text-body mb-6 leading-tight">
            Why Enterprise Software Solutions Matter
          </h2>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            Enterprise software solutions are the backbone of modern
            organizations, enabling streamlined operations, enhanced
            collaboration, and data-driven decision-making. Our expertise
            delivers tailored software that drives efficiency, scalability, and
            innovation across industries.
          </p>
          <div className="space-y-8 mb-10">
            <div className="flex items-start gap-5">
              <svg
                className="w-8 h-8 text-accent flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <div>
                <h3 className="text-2xl font-semibold text-body mb-2">
                  Operational Efficiency
                </h3>
                <p className="text-muted leading-relaxed">
                  Our solutions optimize business processes, automate repetitive
                  tasks, and integrate disparate systems to boost productivity
                  and reduce operational costs.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <svg
                className="w-8 h-8 text-accent flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <div>
                <h3 className="text-2xl font-semibold text-body mb-2">
                  Scalable Technology
                </h3>
                <p className="text-muted leading-relaxed">
                  We build software that grows with your business, leveraging
                  cloud-native architectures and modern frameworks to ensure
                  long-term scalability and flexibility.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <svg
                className="w-8 h-8 text-accent flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <div>
                <h3 className="text-2xl font-semibold text-body mb-2">
                  Data-Driven Insights
                </h3>
                <p className="text-muted leading-relaxed">
                  Our analytics and BI platforms empower your organization with
                  real-time insights, enabling informed decision-making and
                  competitive advantage.
                </p>
              </div>
            </div>
          </div>
          {/* <button
            className="bg-accent text-white px-10 py-4 rounded-full transition-all duration-300 shadow-xl hover:bg-opacity-90"
            onClick={() =>
              console.log("Get Started with Enterprise Software clicked")
            }
          >
            Start Your Enterprise Transformation
          </button> */}

          <Link
            href={"/contact-us"}
            className="bg-accent text-white px-8 py-4 rounded-full transition-all duration-300  hover:bg-opacity-90"
          >
            Start Your Enterprise Transformation
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-extrabold text-body text-center mb-6">
            Our Enterprise Software Services
          </h2>
          <p className="text-lg text-muted text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive suite of enterprise software services,
            designed to empower your organization with innovative, scalable, and
            secure solutions tailored to your unique business challenges.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {enterpriseServices.map((service, index) => (
              <div
                key={index}
                className="bg-subtle rounded-2xl p-8 hover:bg-white hover:border border-accent transition-all duration-500 shadow-xl hover:shadow-2xl"
              >
                <svg
                  className="w-14 h-14 text-accent mb-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d={service.icon} />
                </svg>
                <h3 className="text-2xl font-semibold text-body mb-4">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="">
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="enterprise-software-process"
          title="Our Enterprise Software Development Process"
          description="A detailed overview of our expert-led process for delivering scalable, secure, and innovative enterprise software solutions."
          processes={enterpriseSoftwareProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
