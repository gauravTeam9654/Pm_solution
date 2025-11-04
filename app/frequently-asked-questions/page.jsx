import FAQSection from "@/components/ui/FAQSection";

const page = () => {
  return (
    <>
      <section className="bg-gradient-to-b from-slate-800 to-slate-600 text-white py-16 md:py-24 pt-32 lg:pt-44">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Got questions about our services? Explore our FAQ section below to
            find answers or reach out to our support team for personalized
            assistance.
          </p>
        </div>
      </section>
      <FAQSection />
    </>
  );
};

export default page;
