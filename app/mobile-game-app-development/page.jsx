"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const MobileGameDevTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Mobile Game Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech leverages cutting-edge technologies like React Native and
          Flutter to deliver immersive, high-performance mobile gaming
          experiences.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "React Native",
              description:
                "Build high-quality, cross-platform mobile games using a single JavaScript codebase with React Native.",
            },
            {
              title: "Flutter",
              description:
                "Create beautiful and fast mobile games using Flutter’s UI toolkit and Dart language for native performance.",
            },
            {
              title: "Unity for Mobile",
              description:
                "Develop feature-rich 2D/3D mobile games with Unity, leveraging its asset store and cross-platform support.",
            },
            {
              title: "Firebase",
              description:
                "Power your games with Firebase backend features like authentication, real-time database, and analytics.",
            },
            {
              title: "GraphQL & REST APIs",
              description:
                "Integrate dynamic content and multiplayer logic with scalable API architectures for seamless communication.",
            },
            {
              title: "Blender & Spine (for Art)",
              description:
                "Design stunning mobile game characters and animations using Blender or Spine, ready for game engines.",
            },
          ].map((tech, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">{tech.title}</h3>
              <p className="text-gray-600">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749192479/mobilegame_hnwzci.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Mobile Game Development Tech", path: null },
        ]}
        title="Mobile Game Development Tech"
        description="Turn your game ideas into reality with KatchinTech’s expertise in mobile game development using React Native, Flutter, and Unity."
        ctaText="Explore Mobile Game Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Mobile Game CTA clicked")}
        showTestimonial={false}
      />

      <MobileGameDevTechSection />

      <DaynmicServicesSection
        title="Mobile Game Development Services"
        description="We craft stunning, scalable, and cross-platform mobile games tailored for iOS and Android using modern frameworks."
        services={[
          {
            title: "Cross-Platform Mobile Game Development",
            description:
              "Build games that work flawlessly on both Android and iOS using React Native and Flutter.",
            benefits: [
              "Single codebase for both platforms",
              "Faster development & updates",
              "Consistent user experience",
            ],
          },
          {
            title: "2D & 3D Mobile Game Design",
            description:
              "Design visually engaging 2D and 3D games that captivate users and perform smoothly.",
            benefits: [
              "Optimized graphics",
              "Smooth animations",
              "Advanced rendering techniques",
            ],
          },
          {
            title: "Multiplayer & Social Integration",
            description:
              "Enable real-time multiplayer features and integrate social sharing to boost engagement.",
            benefits: [
              "Real-time syncing",
              "Chat and leaderboard systems",
              "Social media integration",
            ],
          },
          {
            title: "In-App Purchases & Monetization",
            description:
              "Integrate in-app purchases and ad systems to generate revenue effectively.",
            benefits: [
              "AdMob & Unity Ads integration",
              "Subscription models",
              "Secure payment flows",
            ],
          },
          {
            title: "Performance & Optimization",
            description:
              "Ensure smooth performance across devices with robust optimization strategies.",
            benefits: [
              "Memory and battery optimization",
              "Fast load times",
              "Device compatibility",
            ],
          },
          {
            title: "App Store Deployment",
            description:
              "Handle end-to-end deployment to Google Play and Apple App Store with proper optimization.",
            benefits: [
              "Compliance with store guidelines",
              "Store listing and ASO support",
              "Post-launch support & updates",
            ],
          },
        ]}
      />

      <CallToAction
        title="Start Building Your Dream Game"
        description="Partner with KatchinTech to bring your game vision to life with immersive gameplay and cutting-edge tech."
        buttonText="Discover Game Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Game Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
