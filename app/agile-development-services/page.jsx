"use client";
import { useState } from "react";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Image from "next/image";
import Link from "next/link";
import { Kanban, Layers3, RefreshCcw } from "lucide-react";

const page = () => {
  const agileProcesses = [
    {
      title: "Agile Discovery Workshop",
      description:
        "We kickstart projects with collaborative workshops to understand your vision, define objectives, and establish key metrics for success. This phase sets the foundation for our iterative approach, ensuring alignment between business goals and development priorities.",
    },
    {
      title: "Sprint Planning & Roadmapping",
      description:
        "Our team breaks down your project into manageable sprints, prioritizing features based on business value. We create a flexible roadmap that adapts to changing needs while maintaining focus on delivering maximum ROI at each development cycle.",
    },
    {
      title: "Iterative Development",
      description:
        "Through short, focused sprints (typically 2-3 weeks), we deliver working software increments. Regular demonstrations allow for continuous feedback, ensuring the product evolves in perfect sync with your requirements and market demands.",
    },
    {
      title: "Daily Standups & Transparency",
      description:
        "Maintaining open communication through daily syncs, we provide complete visibility into progress, challenges, and next steps. This fosters collaboration and enables quick course corrections when needed.",
    },
    {
      title: "Continuous Integration/Testing",
      description:
        "Quality is built into every phase with automated testing and continuous integration practices. We ensure each increment meets rigorous standards before moving forward, reducing technical debt and future rework.",
    },
    {
      title: "Retrospectives & Improvement",
      description:
        "After each sprint, we analyze what worked well and identify improvement opportunities. This commitment to continuous refinement enhances our velocity and the quality of deliverables throughout the engagement.",
    },
  ];

  const agileBenefits = [
    {
      title: "Faster Time-to-Market",
      description:
        "Deliver functional components in weeks rather than months. Our Agile approach gets valuable features to users quickly, allowing for early validation and faster realization of business benefits.",
      icon: Layers3,
    },
    {
      title: "Adaptive to Change",
      description:
        "Easily incorporate new requirements or market shifts without derailing projects. Agile's flexible framework ensures your product stays relevant as business needs evolve.",
      icon: RefreshCcw,
    },
    {
      title: "Reduced Risk",
      description:
        "Continuous delivery and testing surface issues early when they're less costly to fix. Regular stakeholder engagement ensures the final product precisely matches expectations.",
      icon: Kanban,
    },
  ];

  const agileFrameworks = [
    {
      title: "Scrum Implementation",
      description:
        "We implement Scrum with certified Scrum Masters to manage complex projects through defined roles, ceremonies, and artifacts. Our approach emphasizes empirical process control and value-driven delivery.",
      icon: "M5 3v16l7-3 7 3V3H5zm2 2h10v12.586l-5-2.143-5 2.143V5z",
    },
    {
      title: "Kanban Optimization",
      description:
        "For continuous flow projects, we implement Kanban with visual workflow management, work-in-progress limits, and cycle time optimization to maximize efficiency and throughput.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12zm0 2a1 1 0 100 2 1 1 0 000-2z",
    },
    {
      title: "SAFe for Enterprises",
      description:
        "For large-scale initiatives, we implement the Scaled Agile Framework (SAFe) to coordinate multiple teams while maintaining Agile principles at enterprise level.",
      icon: "M4 4h12v12H4V4zm2 2v8h8V6H6zm2 2h4v4H8V8z",
    },
    {
      title: "Hybrid Agile Models",
      description:
        "When regulatory or other constraints require, we design tailored hybrid approaches blending Agile with necessary waterfall elements to meet compliance without sacrificing agility.",
      icon: "M10 2a8 8 0 100 16 8 8 0 000-16zm1 4h2v6h-2V6zm-2 4H7v2h2v-2z",
    },
  ];

  const [activeBenefit, setActiveBenefit] = useState(0);

  return (
    <div className="agile-development-page">
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1751100631/Consulting_ikoihm.webp"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "Agile Development", onClick: null },
        ]}
        title="Agile Development Services"
        description="Transform your software delivery with our certified Agile development services. We implement Scrum, Kanban, and SAFe frameworks to deliver high-quality software faster, with greater flexibility and alignment to your business objectives."
        ctaText="Start Your Agile Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Agile Development CTA clicked")}
      />

      <section className="py-20 bg-subtle">
        <div className="container mx-auto px-6">
          {/* Heading Area */}
          <div className="mb-12 max-w-3xl">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-body mb-4">
              The Agile Advantage
            </h2>
            <p className="text-lg text-muted leading-relaxed">
              Agile development isn't just a methodology—it's a business
              transformation. Our approach delivers tangible benefits that
              directly impact your bottom line and competitive position.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {agileBenefits.map((benefit, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-white border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 text-accent rounded-full transition-transform group-hover:scale-110">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d={benefit.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-body">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="flex flex-col lg:flex-row items-stretch gap-0 lg:min-h-screen">
          {/* Content Section */}
          <div className="lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center">
            <h2 className="text-5xl font-extrabold text-body mb-6">
              Our Agile Frameworks
            </h2>
            <p className="text-lg text-muted mb-8 leading-relaxed">
              We tailor Agile implementations to your specific context,
              selecting and adapting frameworks to maximize their effectiveness
              for your unique challenges and organizational structure.
            </p>

            <div className="space-y-8">
              {agileFrameworks.map((framework, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <svg
                      className="w-10 h-10 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d={framework.icon} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-body mb-2">
                      {framework.title}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {framework.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:w-1/2 h-96 lg:h-auto">
            <Image
              src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750681731/image2_fz01tp.webp"
              alt="Enterprise Software Solutions"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              srcSet="
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750681731/image2_fz01tp.webp 320w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750681731/image2_fz01tp.webp 640w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750681731/image2_fz01tp.webp 1280w"
              width="1280"
              height="800"
              quality={75}
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-subtle">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold text-body mb-6">
              Agile Development in Action
            </h2>
            <p className="text-lg text-muted max-w-3xl mx-auto leading-relaxed">
              See how we've helped organizations across industries transform
              their software delivery through Agile practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="bg-accent text-white text-xl font-bold py-2 px-4 rounded-full inline-block mb-6">
                Case Study
              </div>
              <h3 className="text-2xl font-semibold text-body mb-4">
                Financial Services Transformation
              </h3>
              <p className="text-muted mb-4 leading-relaxed">
                Reduced time-to-market by 40% for a leading bank's digital
                banking platform through Scrum implementation with distributed
                teams across 3 continents.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>12 cross-functional teams coordinated</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>CI/CD pipeline established</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>95% reduction in critical defects</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="bg-accent text-white text-xl font-bold py-2 px-4 rounded-full inline-block mb-6">
                Case Study
              </div>
              <h3 className="text-2xl font-semibold text-body mb-4">
                Healthcare Platform Scaling
              </h3>
              <p className="text-muted mb-4 leading-relaxed">
                Implemented SAFe framework for a healthcare startup, enabling
                them to scale from 3 to 15 teams while maintaining regulatory
                compliance and rapid innovation.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>HIPAA-compliant Agile processes</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>3x increase in feature delivery</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 text-accent mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span>Enterprise-wide Agile training</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <DaynmicProcessTimeline
        id="agile-process"
        title="Our Agile Delivery Process"
        description="Experience our proven Agile methodology that delivers results through collaboration, transparency, and continuous improvement at every stage."
        processes={agileProcesses}
      />

      <section className="py-14 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bol text-white mb-6">
              Ready to Transform Your Development Process?
            </h2>
            <p className="text-lg text-gray-200 leading-relaxed mb-8">
              Whether you're new to Agile or looking to optimize existing
              practices, our certified Agile coaches can help you achieve better
              results.
            </p>

            <Link
              href={"/contact-us"}
              className="bg-accent text-white px-8 py-4 rounded-full text-lg font-semibold  hover:bg-opacity-90 transition-all duration-300"
            >
              Schedule Your Agile Consultation
            </Link>
          </div>
        </div>
      </section>

      <ClientTestimonials />
      <EnquirySection />
    </div>
  );
};

export default page;
