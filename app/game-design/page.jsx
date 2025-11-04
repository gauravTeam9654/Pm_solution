"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const GameDesignTechSection = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Game Design Technologies
        </h2>
        <p className="text-center text-gray-600 mb-12">
          KatchinTech combines artistic vision with cutting-edge tools to bring
          unforgettable game design experiences to life.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Level Design Tools",
              description:
                "Craft immersive and interactive levels using tools like Unity ProBuilder and Unreal Landscape.",
            },
            {
              title: "UI/UX Design Systems",
              description:
                "Deliver intuitive and engaging interfaces using Figma, Adobe XD, and in-engine UI editors.",
            },
            {
              title: "Narrative Design Engines",
              description:
                "Create branching storylines and cinematic moments with tools like Ink, Twine, and Timeline.",
            },
            {
              title: "Animation & Rigging",
              description:
                "Bring characters and environments to life with Blender, Spine, and Unity’s Mecanim.",
            },
            {
              title: "Sound Design Integration",
              description:
                "Immerse players through dynamic soundscapes using FMOD, Wwise, and in-game audio triggers.",
            },
            {
              title: "2D/3D Asset Creation",
              description:
                "Design high-quality assets using Photoshop, Illustrator, Maya, and Substance Painter.",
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
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749192476/gamedegiens2_vxprab.avif"
        breadcrumb={[
          { text: "Home", path: "/" },
          {
            text: "Industries",
            path: "/industries",
          },
          { text: "Game Design Services", path: null },
        ]}
        title="Game Design Services"
        description="Design next-generation games with stunning visuals, engaging mechanics, and artistic storytelling—powered by KatchinTech’s expertise."
        ctaText="Explore Game Design"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Game Design CTA clicked")}
        showTestimonial={false}
      />

      <GameDesignTechSection />

      <DaynmicServicesSection
        title="Game Design Services"
        description="At KatchinTech, we craft visually engaging, emotionally resonant, and expertly designed games that captivate players across platforms."
        services={[
          {
            title: "UI/UX Game Design",
            description:
              "Design seamless interfaces and engaging interactions to enhance player experience.",
            benefits: [
              "Intuitive HUDs and menus",
              "Smooth user flow",
              "Cross-platform consistency",
            ],
          },
          {
            title: "Narrative Game Design",
            description:
              "Build captivating storylines and character arcs for emotional depth and engagement.",
            benefits: [
              "Branching dialogues",
              "Cinematic cutscenes",
              "Interactive storytelling",
            ],
          },
          {
            title: "Visual Style & Art Direction",
            description:
              "Define a unique aesthetic and cohesive style that aligns with the game’s theme.",
            benefits: [
              "Custom concept art",
              "Cohesive visual branding",
              "Style guides and palettes",
            ],
          },
          {
            title: "Sound & Music Integration",
            description:
              "Elevate gameplay with immersive soundtracks, effects, and adaptive audio.",
            benefits: [
              "Dynamic audio systems",
              "Original soundtracks",
              "Spatial and ambient effects",
            ],
          },
        ]}
      />

      <CallToAction
        title="Let's Design the Future of Gaming"
        description="Partner with KatchinTech to create stunning, immersive game designs that players love."
        buttonText="Discover Game Design"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-600"
        buttonTextColor="text-white"
        buttonHoverColor="hover:bg-yellow-500"
        onButtonClick={() => alert("Game Design CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
