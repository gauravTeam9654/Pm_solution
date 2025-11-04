"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import TechStacks from "@/components/ui/TechStacks";
import Link from "next/link";
import Image from "next/image";
const solutions = [
  {
    title: "iOS App Development Tools",
    description:
      "Build high-performance iOS apps with KatchinTech's development tools.",
    features: [
      "Leverage Swift and Xcode for iOS development",
      "Streamline development with reusable components",
      "Ensure app reliability on Apple devices",
    ],
  },
  {
    title: "Custom iOS UI/UX Design",
    description:
      "Create engaging user experiences with KatchinTech's iOS design solutions.",
    features: [
      "Reduce churn with iOS-optimized designs",
      "Adhere to Apple's Human Interface Guidelines",
      "Enhance accessibility and usability",
    ],
  },
  {
    title: "Enterprise iOS App Solutions",
    description:
      "Tailored iOS app solutions by KatchinTech for complex organizational needs.",
    features: [
      "Support large-scale iOS app development",
      "Integrate with enterprise systems via iOS APIs",
      "Ensure security and compliance",
    ],
  },
  {
    title: "iOS Notification Systems",
    description:
      "KatchinTech's intelligent notification solutions for iOS user engagement.",
    features: [
      "Automate personalized push notifications",
      "Increase retention with targeted messaging",
      "Integrate with iOS notification frameworks",
    ],
  },
  {
    title: "iOS Performance Optimization",
    description: "KatchinTech's tools for optimizing iOS app performance.",
    features: [
      "Real-time performance monitoring",
      "Automated resource optimization",
      "Improve user satisfaction with fast apps",
    ],
  },
  {
    title: "iOS User Engagement Analytics",
    description:
      "Comprehensive analytics for tracking iOS user engagement by KatchinTech.",
    features: [
      "Monitor user behavior in real-time",
      "Automate data-driven recommendations",
      "Integrate with iOS analytics tools",
    ],
  },
];
const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750072517/iosappdevlemt12_y2ynra.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/Industries",
          },
          { text: "iOS App Development Services", onClick: null },
        ]}
        title="iOS App Development Services"
        description="Elevate your mobile presence with KatchinTech's cutting-edge iOS app development solutions, designed to deliver superior performance, seamless user experiences, and scalability on Apple devices."
        ctaText="Explore iOS App Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("iOS App Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for iOS App Development"
        description="At KatchinTech, we specialize in crafting high-performance iOS apps tailored to your business needs. Our services ensure engaging, secure, and scalable applications for the Apple ecosystem."
        services={[
          {
            title: "iOS App Development Consulting",
            description:
              "Leverage KatchinTech's expertise in iOS platforms to create optimized app development strategies for iPhone and iPad.",
            benefits: [
              "Maximize app performance on Apple devices",
              "Utilize iOS-specific features like Siri and ARKit",
              "Ensure alignment with App Store guidelines",
            ],
          },
          {
            title: "Custom iOS App Development",
            description:
              "KatchinTech builds bespoke iOS apps tailored to your business requirements.",
            benefits: [
              "Create apps for specific user workflows",
              "Integrate with iOS-native APIs",
              "Ensure high performance and reliability",
            ],
          },
          {
            title: "iOS UI/UX Design",
            description:
              "Craft intuitive and engaging user interfaces with KatchinTech's iOS design expertise.",
            benefits: [
              "Design iOS-specific, user-friendly interfaces",
              "Enhance retention with seamless UX",
              "Optimize for iOS accessibility standards",
            ],
          },
          {
            title: "iOS App Performance Optimization",
            description:
              "KatchinTech's tools ensure your iOS apps run smoothly and efficiently on Apple devices.",
            benefits: [
              "Real-time performance monitoring",
              "Optimize resource usage for speed",
              "Reduce app crashes and latency",
            ],
          },
          {
            title: "iOS App Security Solutions",
            description:
              "Protect your iOS apps with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement secure coding for iOS",
              "Ensure compliance with App Store security standards",
              "Safeguard user data with encryption",
            ],
          },
          {
            title: "iOS Cloud Integration",
            description:
              "KatchinTech's cloud solutions enable scalable and accessible iOS app development.",
            benefits: [
              "Integrate with iCloud for seamless data sync",
              "Reduce infrastructure costs",
              "Scale apps with user growth",
            ],
          },
        ]}
      />

      <TechStacks />

      <section className=" bg-gray-100 flex justify-between flex-col lg:flex-row">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750833346/iosapp_plqlyp.avif"
            alt="nativeapp"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            // sizes="(max-width: 1024px) 100vw, 800px"
            srcSet="
      https://res.cloudinary.com/dwyqvicfz/image/upload/v1750833346/iosapp_plqlyp.avif 320w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750833346/iosapp_plqlyp.avif 640w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750833346/iosapp_plqlyp.avif 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        <div className="md:w-1/2 md:pl-8 lg:py-8 py-4 md:py-4 px-4 flex flex-col justify-center ">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why iOS Apps Are the Future
          </h2>

          <p className="text-lg text-gray-700 mb-4">
            iOS continues to lead the mobile industry with unmatched
            performance, seamless integration, and a loyal global user base.
            Businesses targeting premium users and scalable mobile strategies
            consistently choose iOS for its reliability and long-term value.
          </p>

          <p className="text-lg text-gray-700 mb-4">
            At <strong>KatchinTech</strong>, we craft native iOS apps tailored
            for your business goals — combining fast, smooth user experiences
            with Apple's latest tools and technologies. From intuitive UI to
            advanced backend integrations, we ensure your app is built for
            impact.
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>Optimized performance with native Swift development</li>
            <li>
              Integration with Apple technologies like Face ID, SiriKit, and
              ARKit
            </li>
            <li>App Store compliance and top-notch data security</li>
            <li>Consistent UX across iPhones, iPads, and Apple Watches</li>
          </ul>

          <Link
            href="/contact-us"
            className="inline-block px-6 py-3 bg-accent text-white rounded-full text-base font-medium hover:bg-accent/90 transition duration-300 self-start"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <SolutionsShowcase
        title="KatchinTech's Innovative iOS App Solutions"
        subtitle="Stay ahead in the mobile industry with KatchinTech's advanced iOS app development solutions, designed to drive performance, engagement, and growth on Apple devices."
        solutions={solutions}
      />

      <CallToAction
        title="Transform Your iOS Mobile Future"
        description="Experience KatchinTech's revolutionary iOS app development solutions that streamline workflows and boost user engagement on Apple devices."
        buttonText="Discover iOS App Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("iOS App Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
