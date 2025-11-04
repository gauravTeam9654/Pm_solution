"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import TechStacks from "@/components/ui/TechStacks";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/wearable_tormo2.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Wearable-app-development", path: null },
        ]}
        title="Wearable App Development Services"
        description="Transform the wearable experience with KatchinTech's innovative app development solutions, designed for seamless performance, intuitive interfaces, and deep integration with wearable devices."
        ctaText="Explore Wearable Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Wearable Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for Wearable App Development"
        description="KatchinTech specializes in creating high-performance, user-friendly apps for wearable devices, leveraging platforms like Wear OS and watchOS to deliver tailored solutions for smartwatches, fitness trackers, and more."
        services={[
          {
            title: "Wearable App Development Consulting",
            description:
              "KatchinTech provides expert guidance to optimize your wearable app development strategy.",
            benefits: [
              "Maximize performance on wearable devices",
              "Leverage device-specific sensors and features",
              "Ensure compatibility with Wear OS and watchOS",
            ],
          },
          {
            title: "Custom Wearable App Development",
            description:
              "KatchinTech builds bespoke apps tailored for wearable devices to meet your business needs.",
            benefits: [
              "Develop apps for smartwatches and fitness trackers",
              "Integrate with wearable sensors and APIs",
              "Ensure scalability and low power consumption",
            ],
          },
          {
            title: "UI/UX Design for Wearable Apps",
            description:
              "Craft intuitive, glanceable interfaces optimized for wearable screens with KatchinTech’s expertise.",
            benefits: [
              "Design compact, user-friendly interfaces",
              "Enhance user engagement with seamless UX",
              "Optimize for wearable design guidelines",
            ],
          },
          {
            title: "Wearable App Performance Optimization",
            description:
              "KatchinTech ensures your wearable apps run efficiently on resource-constrained devices.",
            benefits: [
              "Real-time performance monitoring",
              "Optimize battery and resource usage",
              "Reduce latency for smooth interactions",
            ],
          },
          {
            title: "Wearable App Security Solutions",
            description:
              "Protect your wearable apps with KatchinTech’s robust cybersecurity measures.",
            benefits: [
              "Implement secure coding practices",
              "Ensure compliance with app store standards",
              "Safeguard user data with encryption",
            ],
          },
          {
            title: "Wearable App Testing and QA",
            description:
              "KatchinTech’s rigorous testing ensures flawless wearable app performance.",
            benefits: [
              "Test across wearable devices and platforms",
              "Ensure compatibility with firmware updates",
              "Deliver bug-free user experiences",
            ],
          },
        ]}
      />

      <TechStacks />

      {/* <section className=" bg-gray-100 flex justify-between flex-col lg:flex-row">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749020669/wearbleapps_wgawhj.avif"
            alt="nativeapp"
            className="w-full h-[100%] lg:h-[700px] object-contine"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            // sizes="(max-width: 1024px) 100vw, 800px"
            srcSet="
            https://res.cloudinary.com/dwyqvicfz/image/upload/v1749020669/wearbleapps_wgawhj.avif 320w,
                https://res.cloudinary.com/dwyqvicfz/image/upload/v1749020669/wearbleapps_wgawhj.avif 640w,
                https://res.cloudinary.com/dwyqvicfz/image/upload/v1749020669/wearbleapps_wgawhj.avif 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        <div className="md:w-1/2 md:pl-8 lg:py-8 py-4 md:py-4 px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold  mb-8">
            Why Wearable Apps Are Shaping the Future
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            Wearable apps are redefining user interaction with their compact,
            intuitive designs and real-time functionality. KatchinTech’s
            wearable app development services create powerful, efficient, and
            engaging apps for smartwatches, fitness trackers, and other wearable
            devices.
          </p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Optimized performance for low-power devices</li>
            <li>Seamless integration with wearable sensors</li>
            <li>Glanceable UI for quick interactions</li>
            <li>Robust security and platform compliance</li>
          </ul>
        </div>
      </section> */}

      <SolutionsShowcase
        title="KatchinTech’s Innovative Wearable App Solutions"
        subtitle="Lead the wearable market with KatchinTech’s advanced app development solutions, designed for performance, user engagement, and scalability on wearable devices."
        solutions={[
          {
            title: "Wearable App Development Tools",
            description:
              "Build efficient wearable apps with KatchinTech’s development tools.",
            features: [
              "Leverage Wear OS, watchOS, and fitness SDKs",
              "Streamline development with reusable components",
              "Ensure reliability across wearable platforms",
            ],
          },
          {
            title: "Custom Wearable UI/UX Design",
            description:
              "Create intuitive, glanceable experiences for wearables with KatchinTech’s design solutions.",
            features: [
              "Design compact UI for small screens",
              "Optimize for wearable design guidelines",
              "Enhance accessibility and usability",
            ],
          },
          {
            title: "Enterprise Wearable Solutions",
            description:
              "Tailored wearable apps for complex organizational needs.",
            features: [
              "Support enterprise-grade wearable deployments",
              "Integrate with enterprise systems",
              "Ensure security and compliance",
            ],
          },
          {
            title: "Wearable Notification Systems",
            description:
              "KatchinTech’s intelligent notification solutions for wearable engagement.",
            features: [
              "Automate actionable notifications",
              "Increase engagement with timely alerts",
              "Integrate with wearable platform APIs",
            ],
          },
          {
            title: "Wearable Performance Optimization",
            description:
              "KatchinTech’s tools for optimizing wearable app performance.",
            features: [
              "Real-time performance monitoring",
              "Automated resource optimization",
              "Improve user satisfaction with fast apps",
            ],
          },
          {
            title: "Wearable User Engagement Analytics",
            description:
              "Comprehensive analytics for tracking user engagement on wearables.",
            features: [
              "Monitor behavior in real-time",
              "Automate data-driven recommendations",
              "Integrate with analytics tools",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Wearable Experience"
        description="Experience KatchinTech’s revolutionary wearable app development solutions that streamline interactions and boost engagement on smartwatches and fitness trackers."
        buttonText="Discover Wearable Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Wearable Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
