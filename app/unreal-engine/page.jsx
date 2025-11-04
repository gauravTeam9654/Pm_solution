"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const UnrealDevelopmentTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Unreal Engine Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech harnesses the power of Unreal Engine to build visually
          stunning and high-performance games across platforms.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Blueprint Visual Scripting",
              description:
                "Use Unreal’s powerful visual scripting system to rapidly prototype and develop game logic without coding.",
            },
            {
              title: "C++ Programming",
              description:
                "Develop complex and high-performance game features using Unreal’s robust C++ API.",
            },
            {
              title: "Nanite & Lumen",
              description:
                "Leverage Unreal Engine 5’s Nanite and Lumen technologies for ultra-realistic graphics and lighting.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749192480/unrealdev_rlovle.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Unreal Engine Development Services", path: null },
        ]}
        title="Unreal Engine Development Services"
        description="Bring cinematic-quality visuals and powerful gameplay mechanics to life with KatchinTech’s Unreal Engine development expertise."
        ctaText="Explore Unreal Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Unreal Development CTA clicked")}
        showTestimonial={false}
      />

      <UnrealDevelopmentTechSection />

      <DaynmicServicesSection
        title="Unreal Engine Development Services"
        description="At KatchinTech, we specialize in Unreal Engine development, crafting interactive experiences and realistic visuals for games across all platforms."
        services={[
          {
            title: "High-Fidelity Game Development",
            description:
              "Create stunning and lifelike 3D games with Unreal’s powerful rendering engine.",
            benefits: [
              "AAA-quality graphics and physics",
              "Real-time rendering capabilities",
              "Optimized for next-gen platforms",
            ],
          },
          {
            title: "VR/AR Development",
            description:
              "Deliver fully immersive virtual and augmented reality experiences using Unreal’s XR tools.",
            benefits: [
              "Support for advanced VR headsets",
              "Highly interactive environments",
              "Seamless integration with AR/VR tech",
            ],
          },
          {
            title: "Multiplayer Game Development",
            description:
              "Develop engaging online multiplayer games with robust networking support.",
            benefits: [
              "Smooth real-time multiplayer functionality",
              "Dedicated server support",
              "Secure and scalable architecture",
            ],
          },
          {
            title: "Performance Optimization",
            description:
              "Optimize your Unreal projects to ensure smooth gameplay on all hardware.",
            benefits: [
              "Reduced load times and lag",
              "Efficient asset streaming",
              "Profiling and debugging tools",
            ],
          },
          {
            title: "Cinematic & Interactive Storytelling",
            description:
              "Create cinematic experiences with Unreal’s Sequencer and animation tools.",
            benefits: [
              "Cutscene creation and editing",
              "Facial animation and mocap integration",
              "Dynamic camera systems",
            ],
          },
          {
            title: "Cross-Platform Deployment",
            description:
              "Deploy games across consoles, PCs, and mobile with Unreal’s cross-platform support.",
            benefits: [
              "One engine, multiple platforms",
              "Unified asset pipeline",
              "Optimized platform-specific performance",
            ],
          },
        ]}
      />

      <CallToAction
        title="Level Up Your Game with Unreal"
        description="Partner with KatchinTech to harness the power of Unreal Engine and deliver unforgettable gaming experiences."
        buttonText="Discover Unreal Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Unreal Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
