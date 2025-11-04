import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-main">
      {/* Hero Section with Background Image and Overlay */}
      <div
        className="h-[450px] bg-cover bg-center flex items-center justify-center text-white relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            At KatchinTech, we value your privacy and are committed to
            protecting your information.
          </p>
        </div>
      </div>

      {/* Privacy Policy Content */}
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="  p-8">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-8">
            Privacy Policy for KatchinTech
          </h2>
          <p className="mb-4">
            KatchinTech will only help you with your project goals. The
            copyrights and artworks related to your project will remain your
            properties.
          </p>
          <p className="mb-4">
            KatchinTech will not re-use any of your artworks. They will neither
            be re-sold nor used for any other sites.
          </p>
          <p className="mb-4">
            KatchinTech assures that all the shared information remains
            confidential. This includes original artwork, contacts, notes, etc.
          </p>
          <p className="mb-4">
            Your privacy will be protected by KatchinTech in all interactions
            with us. The client email addresses are kept confidential and not
            shared with any other third parties. KatchinTech sends e-mailers to
            only those clients who wish to receive them.
          </p>
          <p className="mb-4">
            KatchinTech sends out regular newsletters for updates and events.
            Every order placed is followed by an e-mailer with the details of
            the order.
          </p>
          <p className="mb-4">
            You can choose the Unsubscribe link from our e-mailer to stop
            receiving more e-mail communication from us.
          </p>

          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold  mb-8 mt-8">
            KatchinTech Data Security
          </h2>
          <p className="mb-4">
            The information that KatchinTech collects online is completely safe.
            KatchinTech has put in place proper checks to prevent unauthorized
            access to data, maintain its accuracy, and ensure its correct use.
            Processes at all levels have been put in place to secure the
            information collected online.
          </p>
          <p className="mb-4">
            KatchinTech does not sell, share, or rent any personal or financial
            information. It is ensured that your purchase online on KatchinTech
            is completely safe. For a purchase made through PayPal, you can
            refer to the PayPal Privacy Policy.
          </p>

          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-8 mt-8">
            Information Collected
          </h2>
          <p className="mb-4">
            Every product order/product request requires the KatchinTech client
            to submit some personal information like e-mail address, information
            related to the order including source files, and client notes. This
            information is only used to complete the order.
          </p>
          <p className="mb-4">
            This information is not disclosed to any third parties. KatchinTech
            uses the e-mail address provided by the client to notify about the
            status of the order. The e-mail address is kept completely
            confidential and not used for any other purpose.
          </p>
          <p className="mb-4">
            We use secure aggregate information to improve the design of our
            website.
          </p>
          <p className="mb-4">
            The individuals who visit a part of the website remain undisclosed
            to our designers when they are briefed about re-designing the
            website. Personal information shared with KatchinTech is not used in
            ways other than described above. Please do complete the contact form
            for any further queries that you may have.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
