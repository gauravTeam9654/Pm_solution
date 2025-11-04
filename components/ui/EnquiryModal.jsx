"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  X,
  ChevronDown,
} from "lucide-react";

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNo: "",
    country: "",
    requirements: "",
  });

  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitMessage, setSubmitMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const clearStatusMessage = () => {
    setTimeout(() => {
      setSubmitStatus(null);
      setSubmitMessage("");
    }, 5000);
  };

  // Submit form to backend
  const submitFormToBackend = async (formDataToSubmit) => {
    try {
      const response = await fetch(
        `https://katchintech.com/api/api/contact/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formDataToSubmit),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw {
          status: response.status,
          data: result,
        };
      }

      return { success: true, data: result };
    } catch (error) {
      console.error("API Error:", error);
      return { success: false, error };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous states
    setSubmitStatus(null);
    setSubmitMessage("");
    setValidationErrors({});

    // Client-side validation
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
      const result = await submitFormToBackend(formData);

      if (result.success) {
        setSubmitStatus("success");
        setSubmitMessage(
          result.data.message || "Thank you! We'll get back to you soon."
        );

        // Reset form
        setFormData({
          fullName: "",
          email: "",
          phoneNo: "",
          country: "",
          requirements: "",
        });
        setFile(null);

        clearStatusMessage();
      } else {
        const error = result.error;

        if (error.status === 400 && error.data.errors) {
          const backendErrors = {};
          error.data.errors.forEach((err) => {
            backendErrors[err.field] = err.message;
          });
          setValidationErrors(backendErrors);
          setSubmitStatus("error");
          setSubmitMessage("Please correct the highlighted fields");
        } else if (error.status === 429) {
          setSubmitStatus("error");
          setSubmitMessage(
            error.data.message || "Too many requests. Please try again later."
          );
        } else if (error.status === 409) {
          setSubmitStatus("error");
          setSubmitMessage(
            error.data.message || "You have already submitted recently."
          );
        } else {
          setSubmitStatus("error");
          setSubmitMessage(
            error.data?.message || "Something went wrong. Please try again."
          );
        }

        clearStatusMessage();
      }
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
      setSubmitMessage(
        "Network error. Please check your connection and try again."
      );
      clearStatusMessage();
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  // Mobile Bottom Sheet Animation Variants
  const mobileSheetVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 200,
        duration: 0.5,
      },
    },
    exit: {
      y: "100%",
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  // Desktop Modal Animation Variants
  const desktopModalVariants = {
    hidden: {
      y: 50,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 200,
        duration: 0.5,
      },
    },
    exit: {
      y: 50,
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
            onClick={closeModal}
          >
            {isMobile ? (
              /* Mobile Bottom Sheet */
              <motion.div
                variants={mobileSheetVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[90svh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Bottom Sheet Handle */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
                </div>

                {/* Close Button for Mobile */}
                <button
                  onClick={closeModal}
                  className="absolute right-4 top-4 z-50 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors duration-200"
                  aria-label="Close"
                >
                  <ChevronDown size={20} />
                </button>

                {/* Mobile Content */}
                <div className="px-6 pb-6 overflow-y-auto max-h-[calc(85vh-60px)]">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    {/* Mobile Header */}
                    <div className="text-center mb-6">
                      <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Book Free Consultation
                      </h1>
                      <p className="text-gray-600 text-sm">
                        Guaranteed response within 8 business hours.
                      </p>
                    </div>

                    {/* Mobile Trust Indicators */}
                    {/* <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-4 mb-6">
                      <div className="grid grid-cols-1 gap-3 text-center">
                        <div className="flex items-center justify-center">
                          <Award size={16} className="mr-2 text-yellow-600" />
                          <span className="text-sm font-medium text-gray-700">
                            6+ years experience
                          </span>
                        </div>
                        <div className="flex items-center justify-center">
                          <Users size={16} className="mr-2 text-blue-600" />
                          <span className="text-sm font-medium text-gray-700">
                            50+ satisfied customers
                          </span>
                        </div>
                        <div className="flex items-center justify-center">
                          <Code size={16} className="mr-2 text-green-600" />
                          <span className="text-sm font-medium text-gray-700">
                            50+ in-house team
                          </span>
                        </div>
                      </div>
                    </div> */}

                    {/* Status Messages */}
                    <AnimatePresence>
                      {submitStatus && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className={`mb-4 p-3 rounded-lg flex items-center text-sm ${
                            submitStatus === "success"
                              ? "bg-green-100 text-green-800 border border-green-200"
                              : "bg-red-100 text-red-800 border border-red-200"
                          }`}
                        >
                          {submitStatus === "success" ? (
                            <CheckCircle className="mr-2 h-4 w-4" />
                          ) : (
                            <AlertCircle className="mr-2 h-4 w-4" />
                          )}
                          <span>{submitMessage}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Mobile Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-gray-600 text-sm mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Full Name"
                          className={`w-full p-3 border rounded-xl transition-colors ${
                            validationErrors.fullName
                              ? "border-red-500 bg-red-50 focus:border-red-500"
                              : "border-gray-300 focus:border-yellow-500"
                          } focus:outline-none focus:ring-2 focus:ring-yellow-500/20`}
                          required
                        />
                        {validationErrors.fullName && (
                          <p className="text-red-500 text-xs mt-1">
                            {validationErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-600 text-sm mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Email Address"
                          className={`w-full p-3 border rounded-xl transition-colors ${
                            validationErrors.email
                              ? "border-red-500 bg-red-50 focus:border-red-500"
                              : "border-gray-300 focus:border-blue-500"
                          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                          required
                        />
                        {validationErrors.email && (
                          <p className="text-red-500 text-xs mt-1">
                            {validationErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-600 text-sm mb-2">
                          Phone No. *
                        </label>
                        <input
                          type="tel"
                          name="phoneNo"
                          value={formData.phoneNo}
                          onChange={handleInputChange}
                          placeholder="Phone Number"
                          className={`w-full p-3 border rounded-xl transition-colors ${
                            validationErrors.phoneNo
                              ? "border-red-500 bg-red-50 focus:border-red-500"
                              : "border-gray-300 focus:border-blue-500"
                          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                          required
                        />
                        {validationErrors.phoneNo && (
                          <p className="text-red-500 text-xs mt-1">
                            {validationErrors.phoneNo}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-600 text-sm mb-2">
                          Select Country *
                        </label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className={`w-full p-3 border rounded-xl transition-colors ${
                            validationErrors.country
                              ? "border-red-500 bg-red-50 focus:border-red-500"
                              : "border-gray-300 focus:border-blue-500"
                          } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                          required
                        >
                          <option value="">Select Country</option>
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                          <option value="India">India</option>
                          <option value="Germany">Germany</option>
                          <option value="France">France</option>
                          <option value="Japan">Japan</option>
                          <option value="Singapore">Singapore</option>
                          <option value="UAE">UAE</option>
                        </select>
                        {validationErrors.country && (
                          <p className="text-red-500 text-xs mt-1">
                            {validationErrors.country}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-600 text-sm mb-2">
                          Your Requirements *
                        </label>
                        <textarea
                          name="requirements"
                          value={formData.requirements}
                          onChange={handleInputChange}
                          placeholder="Please describe your project requirements, budget, timeline, and any specific needs..."
                          className={`w-full p-3 border rounded-xl transition-colors ${
                            validationErrors.requirements
                              ? "border-red-500 bg-red-50 focus:border-red-500"
                              : "border-gray-300 focus:border-blue-500"
                          } focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none`}
                          rows="3"
                          required
                        ></textarea>
                        {validationErrors.requirements && (
                          <p className="text-red-500 text-xs mt-1">
                            {validationErrors.requirements}
                          </p>
                        )}
                      </div>

                      <div className="pt-4">
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                          className={`w-full font-semibold py-4 px-6 rounded-xl flex items-center justify-center transition-all duration-200 ${
                            isSubmitting
                              ? "bg-gray-400 cursor-not-allowed"
                              : "bg-gradient-to-r from-yellow-600 to-yellow-600 hover:from-yellow-700 hover:to-yellow-700 text-white shadow-lg hover:shadow-xl"
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2
                                size={18}
                                className="mr-2 animate-spin"
                              />
                              SUBMITTING...
                            </>
                          ) : (
                            <>
                              ENQUIRE NOW
                              <ArrowRight size={18} className="ml-2" />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              /* Desktop Modal - Original Design */
              <motion.div
                variants={desktopModalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button - Desktop */}
                <button
                  onClick={closeModal}
                  className="absolute right-4 top-4 z-50 p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors duration-200 shadow-lg"
                  aria-label="Close modal"
                >
                  <X size={24} />
                </button>

                <div className="flex flex-col lg:flex-row h-full">
                  {/* Left Section - Desktop Only */}
                  <div className="w-full lg:w-1/2 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 p-8 relative">
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                    >
                      <h2 className="text-xl font-semibold text-white mb-6">
                        Trusted by Startups and Fortune 500 companies
                      </h2>

                      <div className="space-y-6">
                        <motion.div
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.3, duration: 0.6 }}
                          className="group"
                        >
                          <div className="flex items-center mb-2">
                            <Award
                              size={20}
                              className="mr-2 text-white group-hover:text-yellow-400 transition-colors"
                            />
                            <span className="font-semibold text-white">
                              6+ years of experience
                            </span>
                          </div>
                          <p className="text-gray-200 text-sm pl-8">
                            We can handle projects of all complexities.
                          </p>
                        </motion.div>

                        <motion.div
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.4, duration: 0.6 }}
                          className="group"
                        >
                          <div className="flex items-center mb-2">
                            <Users
                              size={20}
                              className="mr-2 text-white group-hover:text-yellow-400 transition-colors"
                            />
                            <span className="font-semibold text-white">
                              50+ satisfied customers
                            </span>
                          </div>
                          <p className="text-gray-200 text-sm pl-8">
                            Startups to Fortune 500, we have worked with all.
                          </p>
                        </motion.div>

                        <motion.div
                          initial={{ x: -30, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.5, duration: 0.6 }}
                          className="group"
                        >
                          <div className="flex items-center mb-2">
                            <Code
                              size={20}
                              className="mr-2 text-white group-hover:text-green-400 transition-colors"
                            />
                            <span className="font-semibold text-white">
                              50+ in-house team
                            </span>
                          </div>
                          <p className="text-gray-200 text-sm pl-8">
                            Top 1% industry talent to ensure your digital
                            success.
                          </p>
                        </motion.div>
                      </div>

                      <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="flex gap-4 mt-8"
                      >
                        <div className="hover:scale-105 transition-transform">
                          <img
                            src="/partner/micrsoftpartner.svg"
                            alt="Microsoft Partner"
                            className="h-20"
                          />
                        </div>
                        <div className="hover:scale-105 transition-transform">
                          <img
                            src="/partner/partneraws.svg"
                            alt="AWS Partner"
                            className="h-20"
                          />
                        </div>
                        <div className="hover:scale-105 transition-transform">
                          <img
                            src="/partner/partnerclutch.svg"
                            alt="clutch"
                            className="h-20"
                          />
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Right Section - Desktop Form */}
                  <div className="w-full lg:w-1/2 bg-white p-8">
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                    >
                      <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        Book Free Consultation
                      </h1>
                      <p className="text-gray-600 mb-6">
                        Guaranteed response within 8 business hours.
                      </p>

                      {/* Status Messages */}
                      <AnimatePresence>
                        {submitStatus && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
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
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                          <div className="w-full sm:w-1/2">
                            <label className="block text-gray-600 text-sm mb-2">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              placeholder="Full Name"
                              className={`w-full p-3 border rounded-lg transition-colors ${
                                validationErrors.fullName
                                  ? "border-red-500 bg-red-50 focus:border-red-500"
                                  : "border-gray-300 focus:border-yellow-500"
                              } focus:outline-none focus:ring-2 focus:ring-yellow-500/20`}
                              required
                            />
                            {validationErrors.fullName && (
                              <p className="text-red-500 text-sm mt-1">
                                {validationErrors.fullName}
                              </p>
                            )}
                          </div>
                          <div className="w-full sm:w-1/2">
                            <label className="block text-gray-600 text-sm mb-2">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="Email Address"
                              className={`w-full p-3 border rounded-lg transition-colors ${
                                validationErrors.email
                                  ? "border-red-500 bg-red-50 focus:border-red-500"
                                  : "border-gray-300 focus:border-blue-500"
                              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                              required
                            />
                            {validationErrors.email && (
                              <p className="text-red-500 text-sm mt-1">
                                {validationErrors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <div className="w-full sm:w-1/2">
                            <label className="block text-gray-600 text-sm mb-2">
                              Phone No. *
                            </label>
                            <input
                              type="tel"
                              name="phoneNo"
                              value={formData.phoneNo}
                              onChange={handleInputChange}
                              placeholder="Phone Number"
                              className={`w-full p-3 border rounded-lg transition-colors ${
                                validationErrors.phoneNo
                                  ? "border-red-500 bg-red-50 focus:border-red-500"
                                  : "border-gray-300 focus:border-blue-500"
                              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                              required
                            />
                            {validationErrors.phoneNo && (
                              <p className="text-red-500 text-sm mt-1">
                                {validationErrors.phoneNo}
                              </p>
                            )}
                          </div>
                          <div className="w-full sm:w-1/2">
                            <label className="block text-gray-600 text-sm mb-2">
                              Select Country *
                            </label>
                            <select
                              name="country"
                              value={formData.country}
                              onChange={handleInputChange}
                              className={`w-full p-3 border rounded-lg transition-colors ${
                                validationErrors.country
                                  ? "border-red-500 bg-red-50 focus:border-red-500"
                                  : "border-gray-300 focus:border-blue-500"
                              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                              required
                            >
                              <option value="">Select Country</option>
                              <option value="United States">
                                United States
                              </option>
                              <option value="Canada">Canada</option>
                              <option value="United Kingdom">
                                United Kingdom
                              </option>
                              <option value="Australia">Australia</option>
                              <option value="India">India</option>
                              <option value="Germany">Germany</option>
                              <option value="France">France</option>
                              <option value="Japan">Japan</option>
                              <option value="Singapore">Singapore</option>
                              <option value="UAE">UAE</option>
                            </select>
                            {validationErrors.country && (
                              <p className="text-red-500 text-sm mt-1">
                                {validationErrors.country}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-gray-600 text-sm mb-2">
                            Your Requirements *
                          </label>
                          <textarea
                            name="requirements"
                            value={formData.requirements}
                            onChange={handleInputChange}
                            placeholder="Please describe your project requirements, budget, timeline, and any specific needs..."
                            className={`w-full p-3 border rounded-lg transition-colors ${
                              validationErrors.requirements
                                ? "border-red-500 bg-red-50 focus:border-red-500"
                                : "border-gray-300 focus:border-blue-500"
                            } focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none`}
                            rows="4"
                            required
                          ></textarea>
                          {validationErrors.requirements && (
                            <p className="text-red-500 text-sm mt-1">
                              {validationErrors.requirements}
                            </p>
                          )}
                        </div>

                        <div className="flex justify-end pt-4">
                          <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                            whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                            className={`font-semibold py-3 px-6 sm:px-8 rounded-full flex items-center transition-all duration-200 ${
                              isSubmitting
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-yellow-600 to-yellow-600 hover:from-yellow-700 hover:to-yellow-700 text-white shadow-lg hover:shadow-xl"
                            }`}
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2
                                  size={18}
                                  className="mr-2 animate-spin"
                                />
                                SUBMITTING...
                              </>
                            ) : (
                              <>
                                ENQUIRE NOW
                                <ArrowRight size={18} className="ml-2" />
                              </>
                            )}
                          </motion.button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
