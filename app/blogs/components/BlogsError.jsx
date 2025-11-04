"use client";

export default function BlogsError({ error }) {
  console.log(error, "hii bhai jdsndjsknkjdk");
  const handleRetry = () => {
    window.location.reload();
  };

  const getErrorMessage = () => {
    if (error?.message) {
      return error.message;
    }
    return "An unexpected error occurred while loading the blogs.";
  };

  const getErrorType = () => {
    if (
      error?.message?.includes("timeout") ||
      error?.message?.includes("aborted")
    ) {
      return "timeout";
    }
    if (
      error?.message?.includes("network") ||
      error?.message?.includes("fetch")
    ) {
      return "network";
    }
    if (
      error?.message?.includes("500") ||
      error?.message?.includes("502") ||
      error?.message?.includes("503")
    ) {
      return "server";
    }
    return "unknown";
  };

  const getErrorIcon = () => {
    const errorType = getErrorType();

    switch (errorType) {
      case "timeout":
        return (
          <svg
            className="w-12 h-12 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
            />
          </svg>
        );
      case "network":
        return (
          <svg
            className="w-12 h-12 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
            />
          </svg>
        );
      case "server":
        return (
          <svg
            className="w-12 h-12 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      default:
        return (
          <svg
            className="w-12 h-12 text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
    }
  };

  const getErrorTitle = () => {
    const errorType = getErrorType();

    switch (errorType) {
      case "timeout":
        return "Request Timeout";
      case "network":
        return "Network Error";
      case "server":
        return "Server Error";
      default:
        return "Something Went Wrong";
    }
  };

  const getErrorSuggestion = () => {
    const errorType = getErrorType();

    switch (errorType) {
      case "timeout":
        return "The request took too long to complete. Please check your internet connection and try again.";
      case "network":
        return "Unable to connect to the server. Please check your internet connection.";
      case "server":
        return "Our servers are experiencing issues. Please try again in a few moments.";
      default:
        return "An unexpected error occurred. Please try refreshing the page.";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-slate-700 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32 xl:pt-42">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-200 mb-4">Blog</h1>
            <p className="text-lg text-white leading-relaxed">
              Stay informed with our latest articles covering cryptocurrency
              trends, blockchain technology, DeFi protocols, and market
              analysis.
            </p>
          </div>
        </div>
      </div>

      {/* Error Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6">{getErrorIcon()}</div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {getErrorTitle()}
          </h2>

          <p className="text-gray-600 mb-6">{getErrorSuggestion()}</p>

          <div className="space-y-3">
            <button
              onClick={handleRetry}
              className="w-full px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
            >
              Try Again
            </button>

            <button
              onClick={() => (window.location.href = "/")}
              className="w-full px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Go to Homepage
            </button>
          </div>

          {/* Technical Error Details (for development) */}
          {process.env.NODE_ENV === "development" && (
            <details className="mt-8 text-left">
              <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                Technical Details
              </summary>
              <pre className="mt-2 p-3 bg-gray-100 rounded text-xs text-gray-700 overflow-auto">
                {error?.stack ||
                  error?.message ||
                  "No additional details available"}
              </pre>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
