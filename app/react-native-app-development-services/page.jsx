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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/reactnativeimage_jkq1mx.jpg"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Industries",
            onClick: () => console.log("Industries clicked"),
          },
          { text: "React Native App Development Services", onClick: null },
        ]}
        title="React Native App Development Services"
        description="Build high-performance, cross-platform mobile apps with KatchinTech's React Native development solutions, delivering seamless user experiences on both iOS and Android."
        ctaText="Explore React Native Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("React Native Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for React Native App Development"
        description="KatchinTech leverages React Native to deliver fast, scalable, and cost-effective mobile apps that run seamlessly on iOS and Android, tailored to your business needs."
        services={[
          {
            title: "React Native Consulting",
            description:
              "KatchinTech provides expert guidance to optimize your React Native development strategy.",
            benefits: [
              "Streamline cross-platform development",
              "Leverage React Native’s reusable components",
              "Ensure compatibility with iOS and Android",
            ],
          },
          {
            title: "Custom React Native App Development",
            description:
              "KatchinTech builds tailored React Native apps to meet your business goals.",
            benefits: [
              "Create apps for both iOS and Android with one codebase",
              "Integrate with native device features",
              "Ensure scalability and performance",
            ],
          },
          {
            title: "UI/UX Design for React Native Apps",
            description:
              "Craft engaging, platform-consistent interfaces with KatchinTech’s design expertise.",
            benefits: [
              "Design responsive, cross-platform UI",
              "Enhance user retention with seamless UX",
              "Optimize for platform-specific guidelines",
            ],
          },
          {
            title: "React Native Performance Optimization",
            description:
              "KatchinTech ensures your React Native apps perform efficiently across platforms.",
            benefits: [
              "Real-time performance monitoring",
              "Optimize resource usage for speed",
              "Reduce app crashes and latency",
            ],
          },
          {
            title: "React Native App Security Solutions",
            description:
              "Protect your React Native apps with KatchinTech’s robust security measures.",
            benefits: [
              "Implement secure coding practices",
              "Ensure compliance with app store standards",
              "Safeguard user data with encryption",
            ],
          },
          {
            title: "React Native App Testing and QA",
            description:
              "KatchinTech’s rigorous testing ensures flawless React Native app performance.",
            benefits: [
              "Test across iOS and Android devices",
              "Ensure compatibility with platform updates",
              "Deliver bug-free user experiences",
            ],
          },
        ]}
      />

      <TechStacks />

      {/* <section className=" bg-gray-100 flex justify-between flex-col lg:flex-row">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019534/andriodapp_lxmuj5.avif"
            alt="nativeapp"
            className="w-full h-[100%] lg:h-[700px] object-contine"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            // sizes="(max-width: 1024px) 100vw, 800px"
            srcSet="
            https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019534/andriodapp_lxmuj5.avif 320w,
                https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019534/andriodapp_lxmuj5.avif 640w,
                https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019534/andriodapp_lxmuj5.avif 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        <div className="md:w-1/2 md:pl-8 lg:py-8 py-4 md:py-4 px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold  mb-8">
            Why React Native Is the Future of Mobile Development
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            React Native empowers businesses to build high-quality,
            cross-platform mobile apps with a single codebase, reducing costs
            and development time. KatchinTech’s React Native services deliver
            fast, reliable, and engaging apps for iOS and Android.
          </p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Single codebase for iOS and Android</li>
            <li>Native-like performance with reusable components</li>
            <li>Seamless integration with device features</li>
            <li>Cost-effective development with robust security</li>
          </ul>
        </div>
      </section> */}

      <SolutionsShowcase
        title="KatchinTech’s Innovative React Native Solutions"
        subtitle="Stay ahead with KatchinTech’s advanced React Native development solutions, designed for cross-platform performance, engagement, and scalability."
        solutions={[
          {
            title: "React Native Development Tools",
            description:
              "Build efficient cross-platform apps with KatchinTech’s React Native tools.",
            features: [
              "Leverage React Native libraries and frameworks",
              "Streamline development with reusable components",
              "Ensure app reliability across platforms",
            ],
          },
          {
            title: "Custom React Native UI/UX Design",
            description:
              "Create engaging cross-platform experiences with KatchinTech’s design solutions.",
            features: [
              "Design responsive, platform-consistent UI",
              "Optimize for iOS and Android guidelines",
              "Enhance accessibility and usability",
            ],
          },
          {
            title: "Enterprise React Native Solutions",
            description:
              "Tailored React Native apps for complex organizational needs.",
            features: [
              "Support large-scale cross-platform deployments",
              "Integrate with enterprise systems",
              "Ensure security and compliance",
            ],
          },
          {
            title: "React Native Push Notification Systems",
            description:
              "KatchinTech’s intelligent notification solutions for user engagement.",
            features: [
              "Automate personalized push notifications",
              "Increase retention with targeted messaging",
              "Integrate with Firebase and platform APIs",
            ],
          },
          {
            title: "React Native Performance Optimization",
            description:
              "KatchinTech’s tools for optimizing React Native app performance.",
            features: [
              "Real-time cross-platform monitoring",
              "Automated resource optimization",
              "Improve user satisfaction with fast apps",
            ],
          },
          {
            title: "React Native User Engagement Analytics",
            description:
              "Comprehensive analytics for tracking user engagement across platforms.",
            features: [
              "Monitor behavior in real-time",
              "Automate data-driven recommendations",
              "Integrate with analytics tools like Firebase",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Cross-Platform Mobile Strategy"
        description="Experience KatchinTech’s revolutionary React Native development solutions that streamline development and boost user engagement across iOS and Android."
        buttonText="Discover React Native Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("React Native Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
