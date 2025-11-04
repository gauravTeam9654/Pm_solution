"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import TechStacks from "@/components/ui/TechStacks";
import Image from "next/image";
const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748854908/webapp_glapsq.jpg"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Industries",
            onClick: () => console.log("Industries clicked"),
          },
          { text: "Flutter App Development Services", onClick: null },
        ]}
        title="Flutter App Development Services"
        description="Create stunning, high-performance cross-platform apps with KatchinTech's Flutter development solutions, delivering seamless user experiences across iOS, Android, and beyond."
        ctaText="Explore Flutter Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Flutter Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for Flutter App Development"
        description="KatchinTech harnesses Flutter’s power to build fast, visually appealing, and scalable apps that run seamlessly across multiple platforms, tailored to your business objectives."
        services={[
          {
            title: "Flutter Development Consulting",
            description:
              "KatchinTech provides expert guidance to optimize your Flutter app development strategy.",
            benefits: [
              "Streamline cross-platform development with Flutter",
              "Leverage Flutter’s widget-based architecture",
              "Ensure compatibility across iOS, Android, and web",
            ],
          },
          {
            title: "Custom Flutter App Development",
            description:
              "KatchinTech builds bespoke Flutter apps tailored to your business needs.",
            benefits: [
              "Create apps for iOS, Android, and web with one codebase",
              "Integrate with native device features",
              "Ensure scalability and high performance",
            ],
          },
          {
            title: "UI/UX Design for Flutter Apps",
            description:
              "Craft visually stunning, platform-consistent interfaces with KatchinTech’s Flutter expertise.",
            benefits: [
              "Design responsive, cross-platform UI with Flutter widgets",
              "Enhance user retention with seamless UX",
              "Optimize for Material Design and Cupertino guidelines",
            ],
          },
          {
            title: "Flutter App Performance Optimization",
            description:
              "KatchinTech ensures your Flutter apps perform efficiently across platforms.",
            benefits: [
              "Real-time performance monitoring",
              "Optimize resource usage for speed",
              "Reduce app crashes and latency",
            ],
          },
          {
            title: "Flutter App Security Solutions",
            description:
              "Protect your Flutter apps with KatchinTech’s robust cybersecurity measures.",
            benefits: [
              "Implement secure coding practices",
              "Ensure compliance with app store standards",
              "Safeguard user data with encryption",
            ],
          },
          {
            title: "Flutter App Testing and QA",
            description:
              "KatchinTech’s rigorous testing ensures flawless Flutter app performance.",
            benefits: [
              "Test across iOS, Android, and web platforms",
              "Ensure compatibility with Flutter updates",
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
            Why Flutter Is the Future of Cross-Platform Development
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            Flutter revolutionizes mobile development with its single codebase,
            enabling fast, visually rich apps across iOS, Android, and web.
            KatchinTech’s Flutter development services deliver powerful,
            scalable, and engaging apps for diverse platforms.
          </p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Single codebase for iOS, Android, and web</li>
            <li>Native-like performance with Flutter’s Skia engine</li>
            <li>Rich, customizable UI with Flutter widgets</li>
            <li>Cost-effective development with robust security</li>
          </ul>
        </div>
      </section> */}

      <SolutionsShowcase
        title="KatchinTech’s Innovative Flutter App Solutions"
        subtitle="Lead the cross-platform market with KatchinTech’s advanced Flutter development solutions, designed for performance, engagement, and scalability."
        solutions={[
          {
            title: "Flutter Development Tools",
            description:
              "Build efficient cross-platform apps with KatchinTech’s Flutter tools.",
            features: [
              "Leverage Flutter SDK and Dart",
              "Streamline development with reusable widgets",
              "Ensure app reliability across platforms",
            ],
          },
          {
            title: "Custom Flutter UI/UX Design",
            description:
              "Create visually appealing cross-platform experiences with KatchinTech’s Flutter solutions.",
            features: [
              "Design responsive UI with Flutter widgets",
              "Optimize for Material Design and Cupertino",
              "Enhance accessibility and usability",
            ],
          },
          {
            title: "Enterprise Flutter Solutions",
            description:
              "Tailored Flutter apps for complex organizational needs.",
            features: [
              "Support large-scale cross-platform deployments",
              "Integrate with enterprise systems",
              "Ensure security and compliance",
            ],
          },
          {
            title: "Flutter Push Notification Systems",
            description:
              "KatchinTech’s intelligent notification solutions for Flutter app engagement.",
            features: [
              "Automate personalized push notifications",
              "Increase retention with targeted messaging",
              "Integrate with Firebase and platform APIs",
            ],
          },
          {
            title: "Flutter Performance Optimization",
            description:
              "KatchinTech’s tools for optimizing Flutter app performance.",
            features: [
              "Real-time cross-platform monitoring",
              "Automated resource optimization",
              "Improve user satisfaction with fast apps",
            ],
          },
          {
            title: "Flutter User Engagement Analytics",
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
        title="Transform Your Cross-Platform Strategy with Flutter"
        description="Experience KatchinTech’s revolutionary Flutter development solutions that streamline development and deliver stunning apps across iOS, Android, and web."
        buttonText="Discover Flutter Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Flutter Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
