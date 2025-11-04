import React from "react";
import Link from "next/link";

const CallToAction = ({
  title = "Ready to Transform Your Financial Operations?",
  description = "Contact our experts today to discover how our solutions can revolutionize your business.",
  buttonText = "Get Started Today",
  href = "/contact-us",
  backgroundGradient = "from-yellow-400 to-orange-400",
  textColor = "text-white",
  buttonBgColor = "bg-white",
  buttonTextColor = "text-blue-600",
  buttonHoverColor = "hover:bg-gray-100",
  containerMargin = "mt-20",
  borderRadius = "0",
  padding = "p-12",
  titleSize = "text-3xl",
  descriptionSize = "text-xl",
  descriptionOpacity = "opacity-90",
  buttonPadding = "py-4 px-8",
  buttonRadius = "rounded-full",
  enableHoverEffects = true,
  customClassName = "",
}) => {
  const hoverClasses = enableHoverEffects
    ? "hover:scale-105 transition-all duration-300 transform"
    : "";

  return (
    <div className={`${containerMargin} text-center ${customClassName}`}>
      <div
        className={`bg-gradient-to-r ${backgroundGradient} ${borderRadius} ${padding} ${textColor}`}
      >
        <h2 className={`${titleSize} font-bold mb-4`}>{title}</h2>
        <p className={`${descriptionSize} mb-8 ${descriptionOpacity}`}>
          {description}
        </p>
        <Link
          href={href}
          className={`${buttonBgColor} ${buttonTextColor} font-bold ${buttonPadding} ${buttonRadius} ${buttonHoverColor} ${hoverClasses} inline-block`}
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
};

export default CallToAction;
