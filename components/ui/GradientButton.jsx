import React from "react";
import Link from "next/link";

const GradientButton = ({
  text = "Click Me",
  href = "/contact-us",
  onClick,
  className = "",
  disabled = false,
  width,
  showArrow = false,
}) => {
  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  const buttonClasses = `
    relative inline-flex items-center justify-center px-8 py-3 
    font-semibold text-white text-lg rounded-lg overflow-hidden
    shadow-lg transition-all duration-300 ease-in-out
    hover:shadow-xl hover:shadow-[#ffb347]/25 focus:outline-none focus:ring-4 focus:ring-[#ffb347]/50
    transform hover:scale-105 active:scale-95
    ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
    ${className}
  `
    .trim()
    .replace(/\s+/g, " ");

  const buttonStyle = width
    ? {
        // width,
        backgroundColor: "#ffb347",
      }
    : {
        backgroundColor: "#ffb347",
      };

  const buttonContent = (
    <>
      <span className="relative z-10 flex items-center gap-2 transition-transform duration-200">
        {text}
        {showArrow && (
          <svg
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        )}
      </span>

      {/* Hover overlay effect */}
      <div
        className="absolute inset-0 rounded-lg transform -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0"
        style={{ backgroundColor: "#ffc675" }}
      ></div>

      {/* Subtle shine effect */}
      <div className="absolute top-0 left-0 w-full h-full rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300">
        <div className="absolute top-1 left-1 right-1 h-1/3 bg-white rounded-t-md"></div>
      </div>

      {/* Active state effect */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-active:opacity-20 transition-opacity duration-75 bg-black"></div>
    </>
  );

  if (href !== "#" && !onClick) {
    return (
      <Link
        href={href}
        className={`${buttonClasses} group`}
        onClick={handleClick}
        style={buttonStyle}
      >
        {buttonContent}
      </Link>
    );
  }

  return (
    <button
      className={`${buttonClasses} group`}
      onClick={handleClick}
      disabled={disabled}
      style={buttonStyle}
    >
      {buttonContent}
    </button>
  );
};

export default GradientButton;
