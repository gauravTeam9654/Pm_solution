"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const VirtualRealityTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Virtual Reality Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech uses advanced technologies like Unity, Unreal Engine, and
          WebXR to build immersive and interactive virtual reality experiences.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Unity VR",
              description:
                "Create compelling VR environments with Unity, leveraging its cross-platform capabilities and strong asset ecosystem.",
            },
            {
              title: "Unreal Engine",
              description:
                "Deliver high-fidelity virtual experiences using Unreal Engine’s powerful rendering and physics systems.",
            },
            {
              title: "WebXR",
              description:
                "Develop web-based VR experiences using WebXR for seamless browser-based interactivity.",
            },
            {
              title: "A-Frame",
              description:
                "Build lightweight VR applications with A-Frame, suitable for quick prototyping and web-based VR.",
            },
            {
              title: "Firebase",
              description:
                "Power your VR apps with Firebase backend for real-time features, analytics, and authentication.",
            },
            {
              title: "Blender & Maya (for Assets)",
              description:
                "Design detailed 3D models and animations for VR using Blender or Maya, integrated into game engines.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749193328/vritualreality_nbrhly.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Virtual Reality Tech", path: null },
        ]}
        title="Virtual Reality Tech"
        description="Transform your ideas into immersive VR experiences with KatchinTech’s expertise in Unity, Unreal Engine, and WebXR."
        ctaText="Explore VR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Virtual Reality CTA clicked")}
        showTestimonial={false}
      />

      <VirtualRealityTechSection />

      <DaynmicServicesSection
        title="Virtual Reality Development Services"
        description="We design and develop immersive VR experiences for training, entertainment, and enterprise using advanced 3D engines and interactive design."
        services={[
          {
            title: "Cross-Platform VR Development",
            description:
              "Create VR applications compatible with Oculus, HTC Vive, and web browsers using WebXR and Unity.",
            benefits: [
              "Support for major VR headsets",
              "Single codebase for multiple platforms",
              "Interactive and responsive designs",
            ],
          },
          {
            title: "3D Environment Design",
            description:
              "Build realistic 3D environments for games, simulations, and educational use cases.",
            benefits: [
              "High-fidelity graphics",
              "Optimized performance",
              "Immersive user experiences",
            ],
          },
          {
            title: "VR Training Simulations",
            description:
              "Develop training simulations for healthcare, manufacturing, and defense industries.",
            benefits: [
              "Real-world skill practice",
              "Cost-effective training",
              "Safe learning environments",
            ],
          },
          {
            title: "Interactive VR Experiences",
            description:
              "Enable user interaction and navigation within virtual environments using intuitive controls.",
            benefits: [
              "Hand-tracking and controllers",
              "Gesture recognition",
              "Enhanced immersion",
            ],
          },
          {
            title: "Performance & Optimization",
            description:
              "Optimize VR apps for smooth frame rates and high visual fidelity across devices.",
            benefits: [
              "Frame rate stability",
              "Optimized memory usage",
              "Multi-device compatibility",
            ],
          },
          {
            title: "VR App Deployment",
            description:
              "Launch VR experiences on app stores and hardware platforms with end-to-end deployment support.",
            benefits: [
              "Oculus Store & SteamVR publishing",
              "VR device testing and QA",
              "Post-launch analytics",
            ],
          },
        ]}
      />

      <CallToAction
        title="Bring Your VR Vision to Life"
        description="Partner with KatchinTech to build immersive virtual reality experiences that engage and inspire."
        buttonText="Discover VR Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Virtual Reality CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
