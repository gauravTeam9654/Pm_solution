"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const UnityDevelopmentTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Unity Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech leverages cutting-edge Unity technologies to deliver
          immersive and high-performance games.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "C# Programming",
              description:
                "Utilize C# for robust scripting to create complex game mechanics and interactions.",
            },
            {
              title: "Unity XR Toolkit",
              description:
                "Build immersive VR/AR experiences with Unity's XR tools for cross-platform compatibility.",
            },
            {
              title: "Shader Graph",
              description:
                "Create stunning visual effects using Unity's Shader Graph for custom shaders.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749192478/unitygamedev_ujtf6q.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Unity Game Development Services", path: null },
        ]}
        title="Unity Game Development Services"
        description="Transform your game ideas into reality with KatchinTech's expert Unity development services, delivering immersive and high-performance gaming experiences."
        ctaText="Explore Unity Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Unity Development CTA clicked")}
        showTestimonial={false}
      />

      <UnityDevelopmentTechSection />

      <DaynmicServicesSection
        title="Unity Game Development Services"
        description="At KatchinTech, we specialize in Unity game development, offering tailored solutions to create engaging and scalable games for various platforms."
        services={[
          {
            title: "2D & 3D Game Development",
            description:
              "Create captivating 2D and 3D games using Unity's powerful engine tailored to your vision.",
            benefits: [
              "High-quality graphics and animations",
              "Cross-platform compatibility",
              "Optimized performance for all devices",
            ],
          },
          {
            title: "VR/AR Game Development",
            description:
              "Build immersive virtual and augmented reality experiences with Unity's XR capabilities.",
            benefits: [
              "Support for Oculus, Vive, and other VR platforms",
              "Realistic interactions and environments",
              "Seamless integration with AR/VR hardware",
            ],
          },
          {
            title: "Multiplayer Game Development",
            description:
              "Develop engaging multiplayer games with Unity's networking solutions for real-time gameplay.",
            benefits: [
              "Low-latency multiplayer experiences",
              "Scalable server infrastructure",
              "Cross-platform multiplayer support",
            ],
          },
          {
            title: "Game Optimization & Performance",
            description:
              "Optimize your Unity games for performance across mobile, PC, and console platforms.",
            benefits: [
              "Improved frame rates and load times",
              "Efficient memory management",
              "Enhanced user experience",
            ],
          },
          {
            title: "Custom Game Tools Development",
            description:
              "Create bespoke tools and plugins in Unity to streamline your game development process.",
            benefits: [
              "Customized workflows for your team",
              "Enhanced productivity with tailored tools",
              "Integration with existing pipelines",
            ],
          },
          {
            title: "Game Porting & Cross-Platform Development",
            description:
              "Port your games to multiple platforms using Unity for maximum reach and engagement.",
            benefits: [
              "Seamless deployment on iOS, Android, PC, and consoles",
              "Unified codebase for easier maintenance",
              "Optimized performance per platform",
            ],
          },
        ]}
      />

      <CallToAction
        title="Bring Your Game Vision to Life"
        description="Experience KatchinTech's Unity expertise to create immersive games that captivate players worldwide."
        buttonText="Discover Unity Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-500"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellowe-400"
        onButtonClick={() => alert("Unity Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
