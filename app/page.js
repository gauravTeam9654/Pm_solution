'use client';

import { useTheme } from "@/components/theme/ThemeProvider";
import HeroSection from "@/components/ui/HeroSection";
import WeWorkWith from "@/components/ui/WeWorkWith";
import OurServices from "@/components/ui/OurServices";
import BannerComponent from "@/components/ui/BannerComponent";
import ITProjectSuccessComponent from "@/components/ui/ITProjectSuccessComponent";
import SolutionsSection from "@/components/ui/SolutionsSection";
import IndustriesSection from "@/components/ui/IndustriesSection";
import TechStacks from "@/components/ui/TechStacks";
import TechTrendsSection from "@/components/ui/TechTrendsSection";
import SuccessStoriesSection from "@/components/ui/SuccessStoriesSection";
import ClientTestimonials from "@/components/ui/ClientTestimonials";
import EnquirySection from "@/components/ui/EnquirySection";

import EnquiryModal from "@/components/ui/EnquiryModal";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <HeroSection />
      {/* <PartnerShowcase /> */}
      {/* <WeWorkWith /> */}
      <OurServices />

      {/* <BannerComponent
        height="500px"
        title="Power Growth with Custom Tech"
        description="Our tailored software solutions help your business move faster, operate smarter, and scale with confidence. The future-ready digital solutions will directly boost your bottom line."
        buttonText="Contact Us"
        stats={[
          { label: '500+ Experts', icon: '✔' },
          { label: '15+ Years', icon: '✔' },
          { label: '2000+ Clients', icon: '✔' },
        ]}
        textColor="text-light"
        buttonBgColor="bg-secondary"
        buttonTextColor="text-light"
      /> */}
      <ITProjectSuccessComponent />

      <div className="bg-slate-800 ">
        <MultiPlatformHero
          title="Innovative Technology Solutions Tailored for Your Success"
          description="Delivering cutting-edge software development, consulting, and digital transformation services to help your business thrive in a fast-evolving digital world."
        />

      </div>
      <IndustriesSection />
      <SolutionsSection />

      <TechStacks />
      {/* <TechExcellenceSection /> */}
      {/* <TechStacks /> */}
      {/* <BannerComponent
        height="400px"
        title="Power Growth with Custom Tech"
        description="Our tailored software solutions help your business move faster, operate smarter, and scale with confidence. The future-ready digital solutions will directly boost your bottom line."
        buttonText="Contact Us"
        stats={[
          { label: '500+ Experts', icon: '✔' },
          { label: '15+ Years', icon: '✔' },
          { label: '2000+ Clients', icon: '✔' },
        ]}
        textColor="text-light"
        buttonBgColor="bg-secondary"
        buttonTextColor="text-light"
      /> */}

      {/* <VersatileSection /> */}
      <TechTrendsSection />
      {/* <SuccessStoriesSection /> */}
      <ClientTestimonials />
      <BannerComponent
        height="500px"
        title="Power Growth with Custom Tech"
        description="Our tailored software solutions help your business move faster, operate smarter, and scale with confidence. The future-ready digital solutions will directly boost your bottom line."
        buttonText="Contact Us"
        stats={[
          { label: '500+ Experts', icon: '✔' },
          { label: '15+ Years', icon: '✔' },
          { label: '2000+ Clients', icon: '✔' },
        ]}
        textColor="text-light"
        buttonBgColor="bg-secondary"
        buttonTextColor="text-light"
      />
      {/* <FAQSection /> */}
      <EnquirySection />
      <EnquiryModal />
    </>

  );
}
