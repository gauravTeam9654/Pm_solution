"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";
import TechStacks from "@/components/ui/TechStacks";
import Image from "next/image";
import { useRouter } from "next/navigation";
const page = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push("/contact-us");
  };

  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748855764/nativeapp_joefdz.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Native-app-development-services", path: null },
        ]}
        title="Native App Development Services"
        description="Transform your mobile presence with KatchinTech's cutting-edge native app development solutions, designed to deliver superior performance, user experience, and scalability."
        ctaText="Explore Native App Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Native App Development CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        title="KatchinTech's IT Services for Native App Development"
        description="At KatchinTech, we understand the unique demands of native app development. Our tailored IT services empower businesses with high-performance, engaging, and scalable mobile applications."
        services={[
          {
            title: "Native App Development Consulting",
            description:
              "Leverage KatchinTech's expertise in iOS and Android platforms to create optimized native app development strategies.",
            benefits: [
              "Maximize app performance and user engagement",
              "Utilize platform-specific features effectively",
              "Ensure cross-platform consistency",
            ],
          },
          {
            title: "Custom Native App Development",
            description:
              "KatchinTech builds bespoke native apps tailored to your business requirements.",
            benefits: [
              "Create apps for specific user needs",
              "Integrate with native device APIs",
              "Ensure scalability and high performance",
            ],
          },
          {
            title: "UI/UX Design for Native Apps",
            description:
              "Craft intuitive and engaging user interfaces with KatchinTech's design expertise.",
            benefits: [
              "Design platform-specific, user-friendly interfaces",
              "Enhance user retention through seamless UX",
              "Optimize for accessibility and performance",
            ],
          },
          {
            title: "App Performance Optimization",
            description:
              "KatchinTech's tools and expertise ensure your native apps run smoothly and efficiently.",
            benefits: [
              "Real-time performance monitoring",
              "Optimize resource usage for speed",
              "Reduce app crashes and latency",
            ],
          },
          {
            title: "Mobile App Security Solutions",
            description:
              "Protect your native apps with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement secure coding practices",
              "Ensure compliance with app store standards",
              "Safeguard user data with encryption",
            ],
          },
          {
            title: "Cross-Platform Native Development",
            description:
              "KatchinTech's solutions enable efficient native app development for both iOS and Android.",
            benefits: [
              "Reduce development time with shared codebases",
              "Maintain platform-specific performance",
              "Streamline multi-platform updates",
            ],
          },
        ]}
      />

      <TechStacks />
      <section className="bg-gray-100 flex justify-between flex-col lg:flex-row">
        {/* Image Side */}
        <div className="md:w-1/2 mb-8 md:mb-0">
          <Image
            src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019536/nativeapp_omherz.avif"
            alt="nativeapp"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            srcSet="
        https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019536/nativeapp_omherz.avif 320w,
        https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019536/nativeapp_omherz.avif 640w,
        https://res.cloudinary.com/dwyqvicfz/image/upload/v1749019536/nativeapp_omherz.avif 1280w"
            width="1280"
            height="800"
            quality={75}
          />
        </div>

        {/* Content Side */}
        <div className="md:w-1/2 md:pl-8 lg:py-8 py-4 md:py-4 px-4 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Why Native Apps Are the Future
          </h2>

          <h3 className="text-xl font-medium text-accent mb-6">
            Built for Speed, Designed for Experience
          </h3>

          <p className="text-lg lg:text-xl text-gray-700 mb-4">
            Native apps are shaping the future of mobile technology by
            delivering unmatched performance, seamless user experiences, and
            deep integration with device capabilities. With KatchinTech's native
            app development services, businesses can create powerful, reliable,
            and engaging apps for iOS and Android platforms.
          </p>

          <p className="text-lg text-gray-700 mb-6">
            Unlike hybrid solutions, native applications are tailored
            specifically for their respective platforms, allowing full
            utilization of hardware and operating system features. This ensures
            smoother animations, faster load times, and a superior overall user
            experience — all crucial for modern users with high expectations.
          </p>

          <div className="bg-white border-l-4 border-accent p-4 mb-6 shadow-sm">
            <p className="text-md italic text-gray-700">
              “Investing in native app development means investing in long-term
              quality, scalability, and performance.”
            </p>
          </div>

          <ul className="list-disc pl-5 text-gray-700 space-y-2 mb-8">
            <li>Superior performance with optimized native code</li>
            <li>Access to advanced device features like cameras and GPS</li>
            <li>Platform-specific designs for enhanced user experience</li>
            <li>Robust security and app store compliance</li>
          </ul>

          <button
            onClick={handleClick}
            className="cursor-pointer mt-auto inline-block px-6 py-3 bg-accent text-white rounded-full text-lg font-medium hover:bg-accent/90 transition"
          >
            Learn More
          </button>
        </div>
      </section>

      <SolutionsShowcase
        title="KatchinTech's Innovative Native App Solutions"
        subtitle="Stay ahead in the mobile industry with KatchinTech's advanced native app development solutions, designed to drive performance, engagement, and growth."
        solutions={[
          {
            title: "Native App Development Tools",
            description:
              "Build high-performance apps with KatchinTech's development tools.",
            features: [
              "Leverage native SDKs for iOS and Android",
              "Streamline development with reusable components",
              "Ensure app reliability and speed",
            ],
          },
          {
            title: "Custom UI/UX Design Solutions",
            description:
              "Create engaging user experiences with KatchinTech's design solutions.",
            features: [
              "Reduce user churn with intuitive designs",
              "Optimize for platform-specific guidelines",
              "Enhance accessibility and usability",
            ],
          },
          {
            title: "Enterprise Native App Solutions",
            description:
              "Tailored native app solutions by KatchinTech for complex organizational needs.",
            features: [
              "Support large-scale app development",
              "Integrate with enterprise systems",
              "Ensure security and compliance",
            ],
          },
          {
            title: "Smart Notification Systems",
            description:
              "KatchinTech's intelligent notification solutions for user engagement.",
            features: [
              "Automate personalized push notifications",
              "Increase user retention with targeted messaging",
              "Integrate with app ecosystems",
            ],
          },
          {
            title: "Dynamic Performance Optimization",
            description:
              "KatchinTech's tools for optimizing native app performance.",
            features: [
              "Real-time performance monitoring",
              "Automated resource optimization",
              "Improve user satisfaction with fast apps",
            ],
          },
          {
            title: "User Engagement Analytics",
            description:
              "Comprehensive analytics for tracking user engagement by KatchinTech.",
            features: [
              "Monitor user behavior in real-time",
              "Automate data-driven recommendations",
              "Integrate with third-party analytics tools",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Your Mobile Future"
        description="Experience KatchinTech's revolutionary native app development solutions that streamline workflows and boost user engagement."
        buttonText="Contact-Us"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Native App Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
