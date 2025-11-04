"use client";
import DynamictHero from "@/components/ui/shared/DynamictHero";
import DynamicExpertiseSection from "@/components/ui/shared/DynamicExpertiseSection";
import DynamicTableOfContents from "@/components/ui/shared/DynamicTableOfContents";
import DynamicDevelopmentSuccess from "@/components/ui/shared/DynamicDevelopmentSuccess";
import DynamicTechStack from "@/components/ui/shared/DynamicTechStack";
import DaynmicProcessTimeline from "@/components/ui/shared/DaynmicProcessTimeline";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import IndustriesGrid from "@/components/ui/IndustriesGrid";
import BusinessCardsCarousel from "@/components/ui/shared/BusinessCardsCarousel";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";
import {
  uiUxExpertiseData,
  uiUxSuccessData,
  uiUxTechStackData,
} from "@/data/uiuxData";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  const uiUxDesignProcesses = [
    {
      title: "User Research & Analysis",
      description:
        "Conduct in-depth research to understand user needs, behaviors, and pain points.",
    },
    {
      title: "Wireframing & Prototyping",
      description:
        "Create wireframes and interactive prototypes to visualize user flows and interfaces.",
    },
    {
      title: "UI Design & Branding",
      description:
        "Craft visually stunning interfaces aligned with your brand identity and user expectations.",
    },
    {
      title: "Usability Testing",
      description:
        "Perform rigorous testing to ensure intuitive and seamless user experiences.",
    },
    {
      title: "Iterative Design Improvements",
      description:
        "Refine designs based on user feedback and analytics to optimize performance.",
    },
    {
      title: "Accessibility Compliance",
      description:
        "Ensure designs meet WCAG standards for inclusive and accessible experiences.",
    },
  ];

  const sectionsData = [uiUxExpertiseData, uiUxSuccessData, uiUxTechStackData];

  return (
    <div>
      <DynamictHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1748954114/uiux-design-services_c1xamr.avif"
        breadcrumb={[
          { text: "Home", onClick: () => console.log("Home clicked") },
          { text: "Services", onClick: () => console.log("Services clicked") },
          { text: "UI/UX Design", onClick: null },
        ]}
        title="UI/UX Design Services"
        description="Transform your digital presence with user-centered, visually appealing, and highly functional UI/UX designs tailored to your business goals."
        ctaText="Start Your UI/UX Journey"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("UI/UX Design CTA clicked")}
      />

      {/* New Section: Why We Are the Best Choice for UI/UX Design */}
      {/* <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Why We Are the Best Choice for UI/UX Design
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our team combines creativity, user insights, and cutting-edge
            technology to deliver exceptional UI/UX designs that drive
            engagement and satisfaction.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <Image
                src="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749021228/uiuxdegiens_bcrcuc.avif"
                alt="uiuximage"
                className="w-auto h-[100%] lg:h-[800px] object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                // sizes="(max-width: 1024px) 100vw, 800px"
                srcSet="
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749021228/uiuxdegiens_bcrcuc.avif 320w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749021228/uiuxdegiens_bcrcuc.avif 640w,
    https://res.cloudinary.com/dwyqvicfz/image/upload/v1749021228/uiuxdegiens_bcrcuc.avif 1280w"
                width="1280"
                height="800"
                quality={75}
              />
            </div>
            <div className="md:w-1/2">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✔</span>
                  <div>
                    <h3 className="font-semibold">User-Centric Approach</h3>
                    <p>
                      We prioritize user needs through in-depth research and
                      iterative testing.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✔</span>
                  <div>
                    <h3 className="font-semibold">
                      Innovative Design Solutions
                    </h3>
                    <p>
                      Our designs blend aesthetics with functionality for
                      memorable experiences.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✔</span>
                  <div>
                    <h3 className="font-semibold">Proven Expertise</h3>
                    <p>
                      Years of experience delivering successful UI/UX projects
                      across industries.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-accent  mr-2">✔</span>
                  <div>
                    <h3 className="font-semibold">Collaborative Process</h3>
                    <p>
                      We work closely with you to align designs with your vision
                      and goals.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-12">
                <Link
                  href={"/contact-us"}
                  className=" bg-accent  text-white px-6 py-3 rounded-lg hover:bg-accent transition"
                >
                  Learn More About Our Process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <div>
        <div className="flex gap-4 py-4 container mx-auto">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 xl:w-7/10">
            <DynamicExpertiseSection {...uiUxExpertiseData} />

            <DynamicDevelopmentSuccess {...uiUxSuccessData} />

            <MultiPlatformHero
              title="UI/UX Design Services"
              description="Create engaging, user-friendly designs that enhance usability and deliver exceptional digital experiences across all platforms."
            />
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block lg:w-2/5 xl:w-3/10">
            <DynamicTableOfContents
              sections={sectionsData}
              title="Navigation"
              ctaText="Need help with UI/UX design?"
              ctaButtonText="Talk to Us"
              onCtaClick={() => console.log("UI/UX Design CTA clicked")}
            />
          </div>
        </div>

        <DynamicTechStack {...uiUxTechStackData} />
        <IndustriesGrid />
        <DaynmicProcessTimeline
          id="ui-ux-design-process"
          title="Our UI/UX Design Process"
          description="A strategic approach to crafting intuitive and engaging user experiences."
          processes={uiUxDesignProcesses}
        />
        <BusinessCardsCarousel />
        <ClientTestimonials />
        {/* <FAQSection /> */}
        <EnquirySection />
      </div>
    </div>
  );
};

export default page;
