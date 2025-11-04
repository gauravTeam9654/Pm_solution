"use client";
import EnquirySection from "@/components/ui/EnquirySection";

const page = () => {
  return (
    <>
      <section
        className="w-full h-[300px] lg:h-[400px] bg-cover bg-center bg-no-repeat relative pt-20 lg:pt-32
             bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
             lg:bg-fixed lg:bg-[url('https://res.cloudinary.com/dwyqvicfz/image/upload/v1749537032/callgril_fojgmx.avif')]"
      >
        <div className="absolute inset-y-0 left-0 w-[100%] bg-gradient-to-r from-black/80 to-transparent hidden lg:block"></div>
        <div className="container mx-auto h-full flex items-center justify-center">
          <div className="text-center text-white relative z-10">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-lg lg:text-xl max-w-2xl mx-auto">
              We're here to answer your questions. Reach out to us today!
            </p>
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
};

export default page;
