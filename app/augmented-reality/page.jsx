"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const ARTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Augmented Reality Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech uses advanced AR platforms like ARKit, ARCore, Unity, and
          WebAR to deliver immersive and interactive AR experiences across
          devices.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "ARKit (iOS)",
              description:
                "Build immersive AR experiences for iOS using Apple's ARKit with seamless integration into iPhones and iPads.",
            },
            {
              title: "ARCore (Android)",
              description:
                "Create interactive AR applications for Android devices using Google's ARCore SDK.",
            },
            {
              title: "Unity for AR",
              description:
                "Develop rich, 3D AR applications with Unity, supporting both ARKit and ARCore with high flexibility.",
            },
            {
              title: "WebAR",
              description:
                "Deliver AR experiences through web browsers without needing an app using WebAR frameworks.",
            },
            {
              title: "Vuforia",
              description:
                "Use Vuforia’s robust computer vision capabilities to build reliable and marker-based AR experiences.",
            },
            {
              title: "Blender & 3D Modeling",
              description:
                "Design 3D assets and animations using Blender to enhance your AR content with realism and creativity.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749193325/augmented-reality_tqytr3.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Augmented Reality", path: null },
        ]}
        title="Augmented Reality Development"
        description="Create immersive AR experiences for retail, education, games, and more with KatchinTech's expertise in ARKit, ARCore, and Unity."
        ctaText="Explore AR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("AR CTA clicked")}
        showTestimonial={false}
      />

      <ARTechSection />

      <DaynmicServicesSection
        title="Augmented Reality Development Services"
        description="We build next-gen AR applications tailored for various industries using cutting-edge AR platforms."
        services={[
          {
            title: "AR App Development",
            description:
              "Custom AR apps for retail, education, real estate, and healthcare using ARKit, ARCore, and Unity.",
            benefits: [
              "Cross-platform support",
              "Marker-based & markerless AR",
              "Real-time interactions",
            ],
          },
          {
            title: "WebAR Development",
            description:
              "Create web-based AR experiences that run on browsers without requiring app downloads.",
            benefits: [
              "No app installation",
              "Works on all major devices",
              "Fast and accessible",
            ],
          },
          {
            title: "AR Game Development",
            description:
              "Design and develop interactive AR games with engaging gameplay and real-world interaction.",
            benefits: [
              "Location-based mechanics",
              "3D object interaction",
              "Multiplayer AR games",
            ],
          },
          {
            title: "3D Modeling for AR",
            description:
              "Create custom 3D assets for AR applications with high detail and performance optimization.",
            benefits: [
              "Realistic textures",
              "Optimized for mobile",
              "Animation-ready assets",
            ],
          },
          {
            title: "AR Integration with E-commerce",
            description:
              "Let your customers visualize products in their environment using AR-powered product previews.",
            benefits: [
              "Try-before-you-buy experience",
              "Increased conversion rates",
              "Supports Shopify, Magento, etc.",
            ],
          },
          {
            title: "AR Consultation & Strategy",
            description:
              "Get expert advice on adopting AR in your business and building a scalable AR roadmap.",
            benefits: [
              "Use-case analysis",
              "Platform selection",
              "POC & MVP strategy",
            ],
          },
        ]}
      />

      <CallToAction
        title="Bring Your AR Vision to Life"
        description="Work with KatchinTech to build immersive and interactive augmented reality experiences that captivate your audience."
        buttonText="Discover AR Solutions"
        backgroundGradient="from-slate-800 to-slate-900 "
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("AR Development CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
