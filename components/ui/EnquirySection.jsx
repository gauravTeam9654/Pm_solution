"use client";
import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import {
  Phone,
  MessageSquare,
  Mail,
  Award,
  Users,
  Code,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function EnquirySection() {
  const formRef = useRef();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNo: "",
    country: "",
    requirements: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [submitMessage, setSubmitMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear validation error for this field when user starts typing
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  // Clear status messages after 5 seconds
  const clearStatusMessage = () => {
    setTimeout(() => {
      setSubmitStatus(null);
      setSubmitMessage("");
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitStatus(null);
    setSubmitMessage("");
    setValidationErrors({});

    // ✅ Client-side validation
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    if (!formData.phoneNo.trim()) errors.phoneNo = "Phone number is required";
    if (!formData.country) errors.country = "Please select a country";
    if (!formData.requirements.trim())
      errors.requirements = "Requirements are required";

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setSubmitStatus("error");
      setSubmitMessage("Please fill in all required fields");
      clearStatusMessage();
      return;
    }

    setIsSubmitting(true);

    try {
      // ✅ Send Email using EmailJS
      await emailjs.send(
        "your_service_id", // Replace with your EmailJS service ID
        "your_template_id", // Replace with your EmailJS template ID
        {
          fullName: formData.fullName,
          email: formData.email,
          phoneNo: formData.phoneNo,
          country: formData.country,
          requirements: formData.requirements,
        },
        "your_public_key" // Replace with your EmailJS public key
      );

      setSubmitStatus("success");
      setSubmitMessage("Thank you! Your enquiry has been sent successfully.");

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phoneNo: "",
        country: "",
        requirements: "",
      });

      clearStatusMessage();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
      setSubmitMessage("Failed to send email. Please try again later.");
      clearStatusMessage();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-main px-0 py-0 md:px-8 md:py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col md:flex-row w-full container mx-auto">
        {/* Left Section */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 p-8">
          <h2 className="text-xl font-semibold text-white mb-4">
            Trusted by Startups and Fortune 500 companies
          </h2>

          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Award size={20} className="mr-2 text-white" />
              <span className="font-semibold text-white">
                6+ years of experience
              </span>
            </div>
            <p className="text-gray-200 text-sm pl-8">
              We can handle projects of all complexities.
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Users size={20} className="mr-2 text-white" />
              <span className="font-semibold text-white">
                50+ satisfied customers
              </span>
            </div>
            <p className="text-gray-200 text-sm pl-8">
              Startups to Fortune 500, we have worked with all.
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-center mb-2">
              <Code size={20} className="mr-2 text-white" />
              <span className="font-semibold text-white">
                50+ in-house team
              </span>
            </div>
            <p className="text-gray-200 text-sm pl-8">
              Top 1% industry talent to ensure your digital success.
            </p>
          </div>

          <div className="flex gap-4 mt-10">
            <img src="/partner/micrsoftpartner.svg" alt="Microsoft Partner" className="h-20" />
            <img src="/partner/partneraws.svg" alt="AWS Partner" className="h-20" />
            <img src="/partner/partnerclutch.svg" alt="Clutch" className="h-20" />
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 bg-main p-4 md:p-8 lg:border">
          <h1 className="text-3xl md:text-4xl font-bold text-body mb-4">
            Book Free Consultation
          </h1>
          <p className="text-muted mb-8">
            Guaranteed response within 8 business hours.
          </p>

          {/* Status Messages */}
          {submitStatus && (
            <div
              className={`mb-6 p-4 rounded-lg flex items-center ${
                submitStatus === "success"
                  ? "bg-green-100 text-green-800 border border-green-200"
                  : "bg-red-100 text-red-800 border border-red-200"
              }`}
            >
              {submitStatus === "success" ? (
                <CheckCircle className="mr-2 h-5 w-5" />
              ) : (
                <AlertCircle className="mr-2 h-5 w-5" />
              )}
              <span>{submitMessage}</span>
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit}>
            {/* Full Name & Email */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="w-full md:w-1/2">
                <label className="block text-gray-600 text-sm mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  className={`w-full p-3 border rounded ${
                    validationErrors.fullName
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                />
                {validationErrors.fullName && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.fullName}
                  </p>
                )}
              </div>
              <div className="w-full md:w-1/2">
                <label className="block text-gray-600 text-sm mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address"
                  className={`w-full p-3 border rounded ${
                    validationErrors.email
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                />
                {validationErrors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Phone & Country */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="w-full md:w-1/2">
                <label className="block text-gray-600 text-sm mb-2">
                  Phone No. *
                </label>
                <input
                  type="tel"
                  name="phoneNo"
                  value={formData.phoneNo}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  className={`w-full p-3 border rounded ${
                    validationErrors.phoneNo
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                />
                {validationErrors.phoneNo && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.phoneNo}
                  </p>
                )}
              </div>
              <div className="w-full md:w-1/2">
                <label className="block text-gray-600 text-sm mb-2">
                  Select Country *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded ${
                    validationErrors.country
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                >
                  <option value="">Select Country</option>
                  {["United States", "Canada", "United Kingdom", "Australia", "India", "Germany", "France", "Japan", "Singapore", "UAE"].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    )
                  )}
                </select>
                {validationErrors.country && (
                  <p className="text-red-500 text-sm mt-1">
                    {validationErrors.country}
                  </p>
                )}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-6">
              <label className="block text-gray-600 text-sm mb-2">
                Your Requirements *
              </label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleInputChange}
                placeholder="Please describe your project requirements..."
                className={`w-full p-3 border rounded ${
                  validationErrors.requirements
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
                rows="4"
              ></textarea>
              {validationErrors.requirements && (
                <p className="text-red-500 text-sm mt-1">
                  {validationErrors.requirements}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`font-semibold py-3 px-6 rounded-full flex items-center transition-all duration-200 ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-accent hover:bg-accent-dark text-white hover:shadow-lg"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="mr-2 animate-spin" />
                    SENDING...
                  </>
                ) : (
                  <>
                    ENQUIRE NOW
                    <ArrowRight size={18} className="ml-2" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
