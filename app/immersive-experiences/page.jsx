"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const ImmersiveExperiencesSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Immersive Experience Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech crafts captivating immersive experiences by blending VR,
          AR, MR, and spatial computing technologies into next-gen solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Unity Engine",
              description:
                "Create highly immersive applications with Unity's real-time 3D engine for AR/VR/MR environments.",
            },
            {
              title: "Unreal Engine",
              description:
                "Leverage Unreal Engine for cinematic immersive visuals and photorealistic interactions.",
            },
            {
              title: "WebXR",
              description:
                "Build immersive web-based AR/VR experiences that run directly in browsers without installs.",
            },
            {
              title: "Microsoft MRTK",
              description:
                "Use the Mixed Reality Toolkit to build spatially aware and responsive environments for immersive headsets.",
            },
            {
              title: "Three.js",
              description:
                "Create immersive 3D interfaces for web using lightweight and powerful Three.js framework.",
            },
            {
              title: "Blender & Maya",
              description:
                "Design high-quality 3D models and animations essential for immersive environments.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749193317/immerisve_ayl0gx.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Immersive Experiences", path: null },
        ]}
        title="Immersive Experiences"
        description="Deliver unforgettable immersive experiences with KatchinTech’s expert solutions across VR, AR, and spatial computing."
        ctaText="Explore Immersive Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Immersive CTA clicked")}
        showTestimonial={false}
      />

      <ImmersiveExperiencesSection />

      <DaynmicServicesSection
        title="Immersive Experience Services"
        description="From virtual training to immersive brand activations, we create environments that engage the senses and captivate your audience."
        services={[
          {
            title: "Virtual Reality Applications",
            description:
              "Build highly immersive VR applications for training, simulation, and entertainment.",
            benefits: [
              "Full sensory immersion",
              "Safe training environments",
              "Remote accessibility",
            ],
          },
          {
            title: "Augmented Reality Solutions",
            description:
              "Enhance real-world interaction by overlaying digital content onto physical spaces.",
            benefits: [
              "Real-time information overlay",
              "Interactive product demos",
              "Retail and education use cases",
            ],
          },
          {
            title: "Mixed Reality Environments",
            description:
              "Bridge physical and digital realities with persistent, shared spatial experiences.",
            benefits: [
              "Context-aware interfaces",
              "Collaborative interaction",
              "HoloLens & Magic Leap integration",
            ],
          },
          {
            title: "Immersive Web Experiences",
            description:
              "Create 3D and VR-ready experiences accessible from any browser via WebXR and Three.js.",
            benefits: [
              "No install required",
              "Wide device reach",
              "Interactive storytelling",
            ],
          },
          {
            title: "3D Design & Animation",
            description:
              "Design hyper-realistic 3D content and animations that power immersive worlds.",
            benefits: [
              "Custom asset creation",
              "Enhanced realism",
              "Optimized for performance",
            ],
          },
          {
            title: "Immersive UX & Interaction Design",
            description:
              "Craft intuitive interactions using voice, gesture, and gaze for seamless immersion.",
            benefits: [
              "Natural user flow",
              "Enhanced usability",
              "Cross-device support",
            ],
          },
        ]}
      />

      <CallToAction
        title="Transform Ideas Into Immersive Realities"
        description="Partner with KatchinTech to create truly immersive digital experiences that captivate, educate, and inspire."
        buttonText="Start Building Immersion"
        backgroundGradient="from-slate-900 to-slate-800"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Immersive CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
