"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const MixedRealityTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Mixed Reality Development Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech blends physical and digital worlds using technologies like
          Unity, MRTK, and Microsoft HoloLens SDK to build immersive Mixed
          Reality solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Unity MR",
              description:
                "Leverage Unity’s cross-platform engine to create Mixed Reality applications for enterprise, education, and entertainment.",
            },
            {
              title: "Microsoft MRTK",
              description:
                "Utilize Microsoft’s Mixed Reality Toolkit (MRTK) for rapid development on HoloLens and other MR platforms.",
            },
            {
              title: "HoloLens SDK",
              description:
                "Build immersive, hands-free MR experiences using Microsoft’s HoloLens SDK with spatial mapping and hand tracking.",
            },
            {
              title: "WebXR",
              description:
                "Deploy browser-based Mixed Reality experiences with WebXR for accessible MR across devices.",
            },
            {
              title: "Azure Spatial Anchors",
              description:
                "Enable persistent and shared Mixed Reality experiences with spatial anchors synced via Azure services.",
            },
            {
              title: "Blender & Maya (for 3D Assets)",
              description:
                "Create and animate high-quality 3D assets to bring digital elements into the real world.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749193327/mixed-reality-tech_x4tmor.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Mixed Reality Tech", path: null },
        ]}
        title="Mixed Reality Tech"
        description="Merge physical and digital realities with KatchinTech’s expert MR development using Unity, MRTK, and Azure Spatial Anchors."
        ctaText="Explore MR Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Mixed Reality CTA clicked")}
        showTestimonial={false}
      />

      <MixedRealityTechSection />

      <DaynmicServicesSection
        title="Mixed Reality Development Services"
        description="We develop Mixed Reality solutions that bridge physical and digital environments—ideal for training, collaboration, and product visualization."
        services={[
          {
            title: "Cross-Platform MR Development",
            description:
              "Build MR apps for HoloLens, Magic Leap, and mobile AR/MR devices using Unity and MRTK.",
            benefits: [
              "Multi-device compatibility",
              "Consistent user experience",
              "Single codebase deployment",
            ],
          },
          {
            title: "Spatial Mapping & Anchors",
            description:
              "Implement spatial understanding with real-world anchors for accurate placement and tracking.",
            benefits: [
              "Persistent spatial memory",
              "Multi-user shared experiences",
              "Real-world interaction",
            ],
          },
          {
            title: "MR for Training & Education",
            description:
              "Deliver immersive training simulations and educational content using real-world context overlays.",
            benefits: [
              "Improved knowledge retention",
              "Hands-on virtual practice",
              "Remote learning capabilities",
            ],
          },
          {
            title: "3D Asset Integration",
            description:
              "Integrate lifelike 3D models into real-world scenes with responsive animations and interactions.",
            benefits: [
              "Realistic digital objects",
              "Seamless AR/MR transitions",
              "Dynamic content updates",
            ],
          },
          {
            title: "Voice & Gesture Interfaces",
            description:
              "Enable hands-free interactions using natural voice commands and hand gestures via HoloLens SDK.",
            benefits: [
              "Intuitive user control",
              "Enhanced accessibility",
              "Gesture and speech recognition",
            ],
          },
          {
            title: "MR App Deployment & Analytics",
            description:
              "Deploy your MR apps across platforms and monitor performance with integrated analytics.",
            benefits: [
              "App Store & enterprise deployment",
              "User engagement tracking",
              "Data-driven improvements",
            ],
          },
        ]}
      />

      <CallToAction
        title="Create Future-Ready MR Experiences"
        description="Collaborate with KatchinTech to build transformative Mixed Reality applications that enhance productivity and engagement."
        buttonText="Start Your MR Journey"
        backgroundGradient="from-slate-800 to-slate-900"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Mixed Reality CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
