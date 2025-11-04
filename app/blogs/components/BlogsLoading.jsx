export default function BlogsLoading() {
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter Skeleton */}
        <div className="mb-10">
          <div className="border-b border-slate-200 pb-6">
            <div className="h-4 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
            <div className="flex flex-wrap gap-3">
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-8 bg-gray-200 rounded w-20 animate-pulse"
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Cards Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
            >
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                  <div className="h-3 bg-gray-200 rounded w-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                  <div className="h-3 bg-gray-200 rounded w-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-12"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="space-y-2 mb-4">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
                <div className="flex gap-2 mb-4">
                  <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                  <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                  <div className="h-6 bg-gray-200 rounded-full w-14"></div>
                </div>
                <div className="h-5 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
