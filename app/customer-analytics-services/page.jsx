"use client";
import DaynmicServicesSection from "@/components/ui/shared/DaynmicServicesSection";
import DynamicHero from "@/components/ui/shared/DynamictHero";
import SolutionsShowcase from "@/components/ui/shared/SolutionsShowcase";
import MultiPlatformHero from "@/components/ui/shared/MultiPlatformHero";
import CallToAction from "@/components/ui/shared/CallToAction";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  return (
    <div>
      <DynamicHero
        backgroundImage="https://res.cloudinary.com/dwyqvicfz/image/upload/v1749113280/custmeranylicts_wena8g.jpg"
        breadcrumb={[
          { text: "Home", path: "/" },
          { text: "Services", path: "/services" },
          { text: "Customer Analytics Services", path: null },
        ]}
        title="Customer Analytics Services"
        description="Unlock the power of customer data with KatchinTech's advanced analytics solutions, designed to drive personalized experiences, optimize marketing strategies, and boost customer retention."
        ctaText="Explore Customer Analytics Solutions"
        ctaIcon={true}
        rightSideImage="/api/placeholder/600/800"
        onCtaClick={() => console.log("Customer Analytics CTA clicked")}
        showTestimonial={false}
      />

      <DaynmicServicesSection
        gridCols={{ sm: 1, md: 2, lg: 3 }}
        title="KatchinTech's IT Services for Customer Analytics"
        description="At KatchinTech, we empower businesses to understand their customers better through cutting-edge analytics solutions. Our services deliver actionable insights to enhance customer engagement and drive growth."
        services={[
          {
            title: "Customer Behavior Analytics",
            description:
              "Leverage KatchinTech's AI and machine learning expertise to analyze customer behavior and preferences.",
            benefits: [
              "Identify purchasing patterns and trends",
              "Personalize customer experiences",
              "Optimize marketing campaigns with data-driven insights",
            ],
          },
          {
            title: "Custom Analytics Platform Development",
            description:
              "KatchinTech builds tailored analytics platforms to meet your unique business needs.",
            benefits: [
              "Develop custom dashboards for customer insights",
              "Integrate with CRM and marketing tools",
              "Ensure scalability and real-time data processing",
            ],
          },
          {
            title: "Predictive Customer Analytics",
            description:
              "Forecast customer behavior and trends with KatchinTech's predictive analytics solutions.",
            benefits: [
              "Predict churn and retention rates",
              "Optimize pricing strategies",
              "Enhance customer lifetime value",
            ],
          },
          {
            title: "Customer Segmentation Solutions",
            description:
              "Segment your customer base effectively with KatchinTech's advanced analytics tools.",
            benefits: [
              "Create targeted marketing campaigns",
              "Improve customer retention strategies",
              "Personalize offerings based on segments",
            ],
          },
          {
            title: "Data Security for Customer Analytics",
            description:
              "Protect sensitive customer data with KatchinTech's robust cybersecurity solutions.",
            benefits: [
              "Implement advanced encryption and compliance protocols",
              "Ensure GDPR and CCPA compliance",
              "Proactively detect and mitigate data threats",
            ],
          },
          {
            title: "Cloud-Based Analytics Solutions",
            description:
              "KatchinTech's cloud solutions provide scalable and accessible customer analytics platforms.",
            benefits: [
              "Access customer insights from anywhere",
              "Reduce infrastructure costs",
              "Scale analytics with business growth",
            ],
          },
        ]}
        learnMoreLinks={[
          "https://example.com/customer-behavior-analytics",
          null,
          "https://example.com/predictive-analytics",
          null,
          "https://example.com/data-security",
          null,
        ]}
      />

      <div className="bg-slate-800">
        <MultiPlatformHero
          title="Customer Analytics Services"
          description="Unlock valuable insights into customer behavior and preferences to drive personalized marketing and improve business decisions."
        />
      </div>

      <SolutionsShowcase
        title="Industries We Serve with Customer Analytics"
        subtitle="Transform customer experiences across industries with KatchinTech's advanced analytics solutions, designed to enhance engagement, optimize marketing, and drive loyalty."
        solutions={[
          {
            title: "E-Commerce",
            description:
              "Boost online sales with KatchinTech's analytics solutions for personalized shopping experiences.",
            features: [
              "Analyze customer purchase behavior",
              "Optimize product recommendations",
              "Enhance cart abandonment strategies",
            ],
          },
          {
            title: "Retail",
            description:
              "Drive in-store and online success with KatchinTech's customer analytics tools.",
            features: [
              "Track customer footfall and preferences",
              "Personalize in-store promotions",
              "Integrate online and offline data",
            ],
          },
          {
            title: "Financial Services",
            description:
              "Enhance customer loyalty with analytics-driven insights for personalized financial offerings.",
            features: [
              "Segment customers for targeted services",
              "Predict loan and credit risk",
              "Improve fraud detection",
            ],
          },
          {
            title: "Healthcare",
            description:
              "Improve patient engagement with analytics solutions tailored for healthcare providers.",
            features: [
              "Analyze patient behavior and preferences",
              "Personalize healthcare communications",
              "Optimize appointment scheduling",
            ],
          },
          {
            title: "Hospitality",
            description:
              "Elevate guest experiences with KatchinTech's customer analytics for personalized services.",
            features: [
              "Track guest preferences and feedback",
              "Optimize loyalty programs",
              "Enhance booking and reservation systems",
            ],
          },
          {
            title: "Telecommunications",
            description:
              "Reduce churn and enhance customer satisfaction with analytics-driven telecom solutions.",
            features: [
              "Predict customer churn with analytics",
              "Optimize service plan offerings",
              "Improve customer support interactions",
            ],
          },
          {
            title: "Marketing Agencies",
            description:
              "Deliver data-driven campaigns with KatchinTech's analytics tools for marketing success.",
            features: [
              "Analyze campaign performance in real-time",
              "Segment audiences for targeted ads",
              "Optimize ROI with predictive insights",
            ],
          },
        ]}
      />

      {/* <SolutionsShowcase
        title="Customer Analytics Use Cases"
        subtitle="Maximize customer insights with KatchinTech's advanced analytics solutions, offering real-time data, predictive modeling, and personalized strategies to drive engagement and growth."
        sectionBackgroundColor="#f3f4f6" // Default background color
        solutions={[
          {
            title: "Customer Churn Prediction",
            description:
              "Identify at-risk customers and reduce churn with predictive analytics tools.",
            features: [
              "Analyze churn patterns in real-time",
              "Implement retention strategies",
              "Monitor customer satisfaction metrics",
            ],
          },
          {
            title: "Personalized Marketing Campaigns",
            description:
              "Create targeted marketing campaigns with customer behavior insights.",
            features: [
              "Segment customers based on preferences",
              "Optimize email and ad campaigns",
              "Track campaign performance in real-time",
            ],
          },
          {
            title: "Customer Journey Mapping",
            description:
              "Understand and optimize the customer journey with detailed analytics.",
            features: [
              "Track touchpoints across channels",
              "Identify pain points and opportunities",
              "Enhance customer experience strategies",
            ],
          },
          {
            title: "Real-Time Customer Insights",
            description:
              "Gain instant insights into customer behavior with real-time analytics dashboards.",
            features: [
              "Monitor customer interactions live",
              "Analyze real-time feedback",
              "Optimize engagement strategies",
            ],
          },
          {
            title: "Sentiment Analysis",
            description:
              "Understand customer sentiment through advanced text and social media analytics.",
            features: [
              "Analyze customer reviews and feedback",
              "Track brand sentiment on social platforms",
              "Improve customer satisfaction strategies",
            ],
          },
          {
            title: "Customer Lifetime Value Optimization",
            description:
              "Maximize customer lifetime value with data-driven insights and strategies.",
            features: [
              "Predict long-term customer value",
              "Optimize loyalty and retention programs",
              "Personalize offerings for high-value customers",
            ],
          },
        ]}
      /> */}

      <CallToAction
        title="Transform Your Customer Insights"
        description="Experience KatchinTech's revolutionary analytics technology that unlocks customer insights, optimizes marketing, and drives business growth."
        buttonText="Discover Customer Analytics Solutions"
        backgroundGradient="from-gray-800 to-gray-900"
        buttonBgColor="bg-yellow-400"
        buttonTextColor="text-gray-900"
        buttonHoverColor="hover:bg-yellow-300"
        onButtonClick={() => alert("Customer Analytics CTA clicked!")}
        containerMargin="mt-16"
      />

      <EnquirySection />
    </div>
  );
};

export default page;
