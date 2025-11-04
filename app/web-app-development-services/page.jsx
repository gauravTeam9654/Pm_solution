"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import { webExpertiseData } from "@/data/web-development/expertiseData";
import { webSuccessData } from "@/data/web-development/successData";
import { webTechStackData } from "@/data/web-development/techStackData";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Link from "next/link";

const page = () => {
  const sampleProcesses = [
    {
      title: "Planning",
      description:
        "We define the web app's purpose, target audience, and desired user experience.",
    },
    {
      title: "Design",
      description:
        "Our team creates a visual structure and interactive prototype for user feedback.",
    },
    {
      title: "Development",
      description:
        "Our experts build UI and server-side functionality to bring your idea to life.",
    },
    {
      title: "Testing",
      description:
        "Our testing team ensures the web app functions flawlessly across all devices.",
    },
    {
      title: "Launch",
      description:
        "Our professionals ensure the web app is launched on-time without any glitches.",
    },
    {
      title: "Maintenance",
      description:
        "Lastly, our support team ensures continuous support & maintenance for future improvements.",
    },
  ];

  const sectionsData = [webExpertiseData, webSuccessData, webTechStackData];

  return (
    <div>
      <DynamictHero />
      <section className="py-16 bg-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              Progressive Web Applications
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Web Apps That Work Like Magic
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Progressive Web Apps combine the accessibility of websites with
              the functionality of native apps. Experience lightning-fast
              performance, offline capabilities, and seamless user interactions.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center group">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Lightning Fast
              </h3>
              <p className="text-gray-600 text-sm">
                Instant loading with smart caching
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Native Experience
              </h3>
              <p className="text-gray-600 text-sm">
                App-like feel in your browser
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-purple-600 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Works Offline
              </h3>
              <p className="text-gray-600 text-sm">
                Full functionality without internet
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500 transition-colors duration-300">
                <svg
                  className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Secure
              </h3>
              <p className="text-gray-600 text-sm">Enterprise-grade security</p>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Cross-Platform
                  </h3>
                </div>
                <p className="text-gray-600">
                  One codebase works seamlessly across all devices - desktop,
                  mobile, and tablet.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Cost Effective
                  </h3>
                </div>
                <p className="text-gray-600">
                  Reduce development costs by 60% compared to building separate
                  native apps.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Easy Updates
                  </h3>
                </div>
                <p className="text-gray-600">
                  Push updates instantly without app store approvals or user
                  downloads.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href={"/contact-us"}
              className="inline-flex items-center gap-2 bg-accent text-white font-medium px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Start Your PWA Project
            </Link>
          </div>
        </div>
      </section>

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...webExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...webSuccessData} />

            <MultiPlatformHero />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Ready to start your project?"
              ctaButtonText="Contact Us"
              onCtaClick={() => console.log("CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...webTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="web-development-process"
          title="Our Web App Development Process"
          description="Here is a streamlined overview of our custom web app development process."
          processes={sampleProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
