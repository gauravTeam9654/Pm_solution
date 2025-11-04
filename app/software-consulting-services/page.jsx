"use client";
import { useState } from "react";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  const softwareConsultingProcesses = [
    {
      title: "Comprehensive Business Analysis",
      description:
        "Our process begins with an in-depth analysis of your business operations, goals, and challenges. We collaborate closely with stakeholders to identify inefficiencies, uncover opportunities, and define clear objectives, ensuring our software solutions align perfectly with your strategic vision and drive measurable outcomes.",
    },
    {
      title: "Strategic Solution Architecture",
      description:
        "We design robust, scalable, and future-ready software architectures tailored to your unique needs. Leveraging modern frameworks, cloud-native technologies, and industry best practices, our solutions ensure seamless performance, adaptability, and alignment with your long-term business strategy.",
    },
    {
      title: "Bespoke Software Development",
      description:
        "Our expert developers craft custom software solutions, including enterprise applications, web platforms, and mobile apps, tailored to your specific requirements. With a focus on quality, performance, and user experience, we deliver solutions that empower your business to thrive in a competitive landscape.",
    },
    {
      title: "Seamless System Integration",
      description:
        "We ensure your new software integrates effortlessly with existing systems, third-party tools, and APIs. Through rigorous testing and meticulous deployment strategies, we minimize disruptions, enhance interoperability, and deliver cohesive solutions that maximize operational efficiency.",
    },
    {
      title: "User Training & Adoption Support",
      description:
        "To ensure successful adoption, we provide comprehensive training programs and change management support. Our tailored sessions empower your team to leverage new software confidently, fostering a culture of innovation and ensuring maximum return on your technology investment.",
    },
    {
      title: "Proactive Maintenance & Optimization",
      description:
        "Our commitment extends beyond deployment with ongoing support, performance monitoring, and continuous optimization. We proactively update and enhance your software to align with evolving business needs, emerging technologies, and industry standards, ensuring sustained value.",
    },
  ];

  const softwareConsultingServices = [
    {
      title: "Custom Software Development",
      description:
        "We specialize in creating bespoke software solutions, from enterprise-grade applications to intuitive web and mobile platforms. Our solutions are meticulously designed to address your unique business challenges, delivering exceptional performance, scalability, and user satisfaction.",
      icon: "M5 3v16l7-3 7 3V3H5zm2 2h10v12.586l-5-2.143-5 2.143V5z",
    },
    {
      title: "CRM Consulting & Implementation",
      description:
        "Transform customer relationships with our tailored CRM solutions. We design and implement systems that streamline sales, enhance customer engagement, and integrate seamlessly with your existing tools, driving loyalty and accelerating business growth.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm0 2a1 1 0 100 2 1 1 0 000-2z",
    },
    {
      title: "Cloud Strategy & Migration",
      description:
        "Our cloud consulting services unlock the power of platforms like AWS, Azure, and Google Cloud. We guide you through strategic cloud adoption, ensuring secure, scalable, and cost-effective solutions that enhance agility and support your digital transformation journey.",
      icon: "M4 4h12v12H4V4zm2 2v8h8V6H6zm2 2h4v4H8V8z",
    },
    {
      title: "Business Process Automation",
      description:
        "Boost efficiency with our automation solutions, designed to eliminate repetitive tasks and optimize workflows. Our custom tools reduce errors, save time, and empower your team to focus on strategic initiatives that drive business success.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm1 4h2v6h-2V6zm-2 4H7v2h2v-2z",
    },
    {
      title: "Cybersecurity Consulting",
      description:
        "Safeguard your business with our comprehensive cybersecurity solutions. From identity management to advanced threat detection, we ensure your software meets stringent compliance standards while protecting sensitive data from evolving risks.",
      icon: "M10 3v14l-5-3V6l5-3zm7 3v8l-5 3V3l5 3z",
    },
    {
      title: "Digital Transformation Consulting",
      description:
        "Embrace innovation with our digital transformation services. We modernize legacy systems, integrate cutting-edge technologies, and align your IT strategy with business goals to drive growth, competitiveness, and long-term success.",
      icon: "M3 3h14v14H3V3zm2 2v10h10V5H5zm2 2h6v6H7V7z",
    },
  ];

  // State for tabbed interface
  const [activeTab, setActiveTab] = useState(0);

  const benefits = [
    {
      title: "Streamlined Operational Efficiency",
      description:
        "Our software consulting services optimize your business processes by automating repetitive tasks, integrating disparate systems, and enhancing workflow efficiency. This results in reduced operational costs, faster time-to-market, and a stronger focus on core business objectives.",
      icon: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
    },
    {
      title: "Scalable & Future-Ready Solutions",
      description:
        "We architect software solutions that grow seamlessly with your business. By leveraging cloud-native technologies, modular designs, and modern frameworks, we ensure your systems remain agile, adaptable, and prepared for future technological advancements.",
      icon: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
    },
    {
      title: "Innovation-Driven Growth",
      description:
        "Our consulting expertise empowers your organization to embrace innovation through advanced technologies like AI, IoT, and automation. We help you transform legacy systems and adopt new solutions, positioning your business for sustained growth and competitive advantage.",
      icon: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
    },
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1751100632/agiledevelopment_f8jchx.webp"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Software Consulting", onClick: null },
        ]}
        title="Software Consulting Services"
        description="Elevate your business with our premier software consulting services. We deliver custom-built, scalable, and secure solutions—from enterprise applications to cloud strategies and digital transformation—that empower your organization to achieve operational excellence and sustained growth."
        ctaText="Partner with Us for Success"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Software Consulting CTA clicked")}
      />

      <section className="bg-subtle min-h-screen flex items-center">
        <div className="flex flex-col lg:flex-row w-full">
          {/* Left: Image */}
          <div className="lg:w-1/2 h-[300px] lg:h-auto">
            <Image
              src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750071082/sotwereconsult_dhjk81.avif"
              alt="Enterprise Software Solutions"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              srcSet="
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750071082/sotwereconsult_dhjk81.avif 320w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750071082/sotwereconsult_dhjk81.avif 640w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750071082/sotwereconsult_dhjk81.avif 1280w"
              width="1280"
              height="800"
              quality={75}
            />
          </div>

          {/* Right: Content */}
          <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
            <h2 className="text-5xl font-extrabold text-body text-center lg:text-left mb-6">
              Why Software Consulting Matters
            </h2>
            <p className="text-lg text-muted text-center lg:text-left mb-12 leading-relaxed">
              In today’s fast-paced digital landscape, software consulting is
              the key to unlocking your business’s full potential. Our strategic
              expertise delivers tailored, innovative solutions that streamline
              operations, foster scalability, and drive transformative growth
              across industries.
            </p>

            <div className="border-b border-accent mb-8">
              <div className="flex flex-wrap gap-4 mb-4">
                {benefits.map((benefit, index) => (
                  <button
                    key={index}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      activeTab === index
                        ? "bg-accent text-white"
                        : "bg-white text-body hover:bg-accent hover:text-white"
                    }`}
                    onClick={() => setActiveTab(index)}
                  >
                    {benefit.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-5 mb-8">
              <svg
                className="w-8 h-8 text-accent flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d={benefits[activeTab].icon} />
              </svg>
              <div>
                <h3 className="text-2xl font-semibold text-body mb-2">
                  {benefits[activeTab].title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {benefits[activeTab].description}
                </p>
              </div>
            </div>

            <Link
              href={"/contact-us"}
              className="bg-accent text-white px-8 max-w-[320px] py-4 rounded-full transition-all duration-300 hover:bg-opacity-90"
            >
              Begin Your Transformation Journey
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-extrabold text-body text-center mb-6">
            Our Software Consulting Services
          </h2>
          <p className="text-lg text-muted text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive suite of software consulting services,
            meticulously crafted to address your unique business challenges.
            From custom development to digital transformation, our solutions
            empower organizations to achieve unparalleled efficiency and
            innovation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {softwareConsultingServices.map((service, index) => (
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
          id="software-consulting-process"
          title="Our Software Consulting Process"
          description="Explore our proven, client-centric process for delivering innovative, scalable, and secure software solutions that drive business success and long-term value."
          processes={softwareConsultingProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
