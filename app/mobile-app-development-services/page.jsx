"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import Image from "next/image";
import {
  appDevelopmentExpertiseData,
  appDevelopmentSuccessData,
  appDevelopmentTechStackData,
} from "@/data/appData";

const page = () => {
  const appDeploymentProcesses = [
    {
      title: "Environment Setup",
      description:
        "We prepare the deployment environment by configuring servers, containers, or cloud platforms.",
    },
    {
      title: "Code Integration",
      description:
        "Integrate backend and frontend code, ensuring all components are production-ready.",
    },
    {
      title: "CI/CD Pipeline Configuration",
      description:
        "Set up automated pipelines for continuous integration and deployment.",
    },
    {
      title: "Security & Compliance Checks",
      description:
        "Apply encryption, API security, and industry compliance standards for a safe deployment.",
    },
    {
      title: "Deployment & Monitoring",
      description:
        "Deploy the application and set up real-time monitoring and alerts.",
    },
    {
      title: "Post-Deployment Support",
      description:
        "Provide ongoing support, patching, performance tuning, and scaling.",
    },
  ];

  const sectionsData = [
    appDevelopmentExpertiseData,
    appDevelopmentSuccessData,
    appDevelopmentTechStackData,
  ];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748855368/appdev_ckkwin.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          {
            text: "Mobile-app-development-services",
            path: null,
          },
        ]}
        title="Mobile App Deployment Made Simple"
        description="Launch your mobile app with confidence. From automated CI/CD pipelines to secure, scalable cloud infrastructure, our team ensures a seamless deployment experience — so you can focus on growth, not guesswork."
        ctaText="Launch Your App Now"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("App Deployment CTA clicked")}
      />

      {/* New Sections After Hero */}
      {/* Section 1: Modern App Development Approach */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <Image
                src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750072013/app12_j9jdbk.avif"
                alt="Modern App Development"
                className="w-full h-auto lg:h-[600px] object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                // sizes="(max-width: 1024px) 100vw, 600px"
                srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750072013/app12_j9jdbk.avif 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750072013/app12_j9jdbk.avif 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750072013/app12_j9jdbk.avif 1280w"
                width="1280"
                height="800"
                quality={75}
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Scalable Modern App Development
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                We follow a forward-thinking approach to app development—one
                that blends the latest technologies with time-tested strategies
                to create solutions that are fast, flexible, and scalable.
                Whether you're launching a new product or modernizing an
                existing one, our methodology is built to support growth at
                every stage of your business journey.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Agile Development
                    </h3>
                    <p className="text-gray-600">
                      Rapid iterations, transparent communication, and
                      incremental improvements ensure your product evolves in
                      alignment with market needs and customer feedback.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Cloud-Native Architecture
                    </h3>
                    <p className="text-gray-600">
                      Our apps are architected from the ground up for the
                      cloud—offering unmatched reliability, performance, and
                      elasticity across global infrastructures.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Security First
                    </h3>
                    <p className="text-gray-600">
                      We embed robust security measures at every layer of
                      development—ensuring compliance, data protection, and
                      peace of mind from day one.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Cross-Platform Excellence */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2">
              <Image
                src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750832730/multiplatfromapp_rmx7ve.webp"
                alt="appimage"
                className="w-auto h-[100%] lg:h-[600px] object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                // sizes="(max-width: 1024px) 100vw, 600px"
                srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750832730/multiplatfromapp_rmx7ve.webp 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750832730/multiplatfromapp_rmx7ve.webp 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1750832730/multiplatfromapp_rmx7ve.webp 1280w"
                width="1280"
                height="800"
                quality={75}
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                One Codebase, Every Platform
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Expand your market reach and accelerate time to market with our
                cross-platform development solutions. Our unified development
                strategy empowers you to launch high-performance apps on iOS,
                Android, and web simultaneously—without compromising on quality,
                responsiveness, or user experience.
              </p>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    Native Android & iOS Applications
                  </h4>
                  <p className="text-gray-700 text-sm">
                    We build high-fidelity native apps that are optimized for
                    each platform—delivering fluid interactions, native UI
                    elements, and peak performance.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    Cross-Platform Development
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Using tools like React Native and Flutter, we create
                    cross-platform apps with shared business logic and
                    consistent performance across devices—maximizing efficiency.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    Unified Code Maintenance
                  </h4>
                  <p className="text-gray-700 text-sm">
                    A centralized codebase streamlines feature updates,
                    simplifies debugging, and ensures consistency across all
                    platforms—saving time and cost.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    Consistent App UI/UX
                  </h4>
                  <p className="text-gray-700 text-sm">
                    Maintain a seamless user journey across devices with
                    standardized design systems, responsive layouts, and
                    synchronized user flows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="">
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content - 70% */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            {/* Expertise Section */}
            <DynamicExpertiseSection {...appDevelopmentExpertiseData} />

            {/* Success Section */}
            <DynamicDevelopmentSuccess {...appDevelopmentSuccessData} />

            <MultiPlatformHero
              title="Mobile App Development Services"
              description="Build high-performance mobile applications for iOS and Android with intuitive interfaces and seamless user experiences."
            />
          </div>

          {/* Right Sidebar - 30% */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with deployment?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("App Deployment CTA clicked")}
            />
          </div>
        </div>

        {/* Tech Stack Section */}
        <DynamicTechStack {...appDevelopmentTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="app-deployment-process"
          title="Our App Deployment Process"
          description="From setup to scale — our approach to reliable app deployment."
          processes={appDeploymentProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
