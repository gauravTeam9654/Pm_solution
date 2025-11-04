"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import TechStacks from "@/components/ui/TechStacks";
import Image from "next/image";
import Link from "next/link";
const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748856051/reactnative_odntvf.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          {
            text: "Industries",
            onClick: () => console.log("Industries clicked"),
          },
          { text: "Android App Development Services", onClick: null },
        ]}
        title="Android App Development Services"
        description="Elevate your mobile presence with KatchinTech's cutting-edge Android app development solutions, crafted for exceptional performance, user experience, and scalability on the Android platform."
        ctaText="Explore Android App Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Android App Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for Android App Development"
        description="At KatchinTech, we specialize in Android app development, delivering high-performance, engaging, and scalable applications tailored to the Android ecosystem."
        services={[
          {
            title: "Android App Development Consulting",
            description:
              "Tap into KatchinTech's expertise in Android to create optimized app development strategies.",
            benefits: [
              "Maximize performance on Android devices",
              "Leverage Android-specific features effectively",
              "Ensure compatibility across Android versions",
            ],
          },
          {
            title: "Custom Android App Development",
            description:
              "KatchinTech builds bespoke Android apps tailored to your business needs.",
            benefits: [
              "Develop apps for diverse Android user bases",
              "Integrate with Android APIs and services",
              "Ensure scalability and optimal performance",
            ],
          },
          {
            title: "UI/UX Design for Android Apps",
            description:
              "Design intuitive and engaging interfaces with KatchinTech's Android expertise.",
            benefits: [
              "Craft Android-specific, user-friendly interfaces",
              "Enhance retention with seamless Android UX",
              "Optimize for Material Design guidelines",
            ],
          },
          {
            title: "Android App Performance Optimization",
            description:
              "KatchinTech ensures your Android apps run smoothly and efficiently.",
            benefits: [
              "Real-time performance monitoring for Android",
              "Optimize resource usage for speed",
              "Minimize crashes and latency on Android devices",
            ],
          },
          {
            title: "Android App Security Solutions",
            description:
              "Secure your Android apps with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement secure coding for Android",
              "Ensure Google Play Store compliance",
              "Protect user data with encryption",
            ],
          },
          {
            title: "Android App Testing and QA",
            description:
              "KatchinTech's rigorous testing ensures flawless Android app performance.",
            benefits: [
              "Test across diverse Android devices",
              "Ensure compatibility with Android versions",
              "Deliver bug-free user experiences",
            ],
          },
        ]}
      />

      <TechStacks />

      <section className=" bg-gray-100 flex justify-between flex-col lg:flex-row">
        <div className="md:w-1/2 mb-8 md:mb-0 p-1">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1750683317/androidapp_djcxgk.avif"
            alt="nativeapp"
            className="w-full h-[100%] lg:h-[700px] object-contine"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            // sizes="(max-width: 1024px) 100vw, 800px"
            srcSet="
      https://res.cloudinary.com/dwyqvicfz/image/upload/v1750683317/androidapp_djcxgk.avif 320w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750683317/androidapp_djcxgk.avif 640w,
          https://res.cloudinary.com/dwyqvicfz/image/upload/v1750683317/androidapp_djcxgk.avif 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        <div className="md:w-1/2 md:pl-8 lg:py-8 py-4 md:py-4 px-4 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Android Apps Are Essential
          </h2>

          <p className="text-lg text-gray-700 mb-4">
            Android powers the majority of the world's smartphones, offering
            massive reach and flexibility. From budget devices to flagship
            phones, the Android ecosystem allows businesses to connect with
            users across diverse markets and demographics.
          </p>

          <p className="text-lg text-gray-700 mb-4">
            At <strong>KatchinTech</strong>, we build native Android apps that
            are fast, scalable, and secure. Leveraging the latest Android tools
            and design systems, we deliver experiences that feel intuitive,
            reliable, and fully aligned with platform standards.
          </p>

          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>High performance with Kotlin and native Android APIs</li>
            <li>
              Access to features like push notifications, sensors, and
              background sync
            </li>
            <li>Material Design for clean, consistent UI/UX</li>
            <li>Secure architecture and Google Play compliance</li>
            <li>
              Broad device compatibility from phones to tablets and wearables
            </li>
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
        title="KatchinTech's Innovative Android App Solutions"
        subtitle="Lead the Android market with KatchinTech's advanced app development solutions, designed for performance, engagement, and growth."
        solutions={[
          {
            title: "Android App Development Tools",
            description:
              "Build high-performance Android apps with KatchinTech's development tools.",
            features: [
              "Leverage Android SDK and Jetpack",
              "Streamline development with reusable components",
              "Ensure app reliability and speed",
            ],
          },
          {
            title: "Custom Android UI/UX Design",
            description:
              "Create engaging Android experiences with KatchinTech's design solutions.",
            features: [
              "Reduce churn with intuitive Material Design",
              "Optimize for Android design guidelines",
              "Enhance accessibility and usability",
            ],
          },
          {
            title: "Enterprise Android Solutions",
            description:
              "Tailored Android app solutions for complex organizational needs.",
            features: [
              "Support large-scale Android deployments",
              "Integrate with enterprise Android systems",
              "Ensure security and compliance",
            ],
          },
          {
            title: "Android Push Notification Systems",
            description:
              "KatchinTech's intelligent notification solutions for Android engagement.",
            features: [
              "Automate personalized push notifications",
              "Increase retention with targeted messaging",
              "Integrate with Firebase Cloud Messaging",
            ],
          },
          {
            title: "Android Performance Optimization",
            description:
              "KatchinTech's tools for optimizing Android app performance.",
            features: [
              "Real-time Android performance monitoring",
              "Automated resource optimization",
              "Improve user satisfaction with fast apps",
            ],
          },
          {
            title: "Android User Engagement Analytics",
            description:
              "Comprehensive analytics for tracking Android user engagement.",
            features: [
              "Monitor behavior in real-time",
              "Automate data-driven recommendations",
              "Integrate with Firebase Analytics",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Android Presence"
        description="Experience KatchinTech's revolutionary Android app development solutions that streamline workflows and boost user engagement."
        buttonText="Discover Android App Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Android App Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
