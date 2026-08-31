export default function SkeletonLoader() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-black min-h-[50vh] sm:min-h-screen flex flex-col items-center justify-start pt-3 sm:pt-10 relative">
        <div className="text-center z-10 px-4 sm:px-8 md:px-16 lg:px-32">
          <div className="bg-gray-400 h-8 sm:h-12 md:h-16 w-64 sm:w-80 mx-auto mb-2 sm:mb-4 rounded animate-pulse"></div>
          <div className="bg-gray-400 h-4 sm:h-6 md:h-8 w-80 sm:w-96 mx-auto mb-3 sm:mb-6 rounded animate-pulse"></div>
          <div className="bg-gray-400 h-4 sm:h-6 md:h-8 w-80 sm:w-96 mx-auto mb-3 sm:mb-6 rounded animate-pulse"></div>
          <div className="bg-gray-400 h-3 sm:h-4 w-24 sm:w-32 mx-auto rounded animate-pulse"></div>
        </div>
      </div>

      <div className="relative flex justify-center -mt-18">
        <div className="bg-gray-300 h-64 sm:h-80 md:h-96 w-full max-w-4xl rounded animate-pulse"></div>
      </div>

      <div className="relative flex justify-center mt-4">
        <div className="bg-gray-300 h-32 sm:h-48 md:h-64 w-64 sm:w-80 md:w-96 rounded animate-pulse"></div>
      </div>

      <div className="relative mt-1 mx-5">
        <div className="w-full flex justify-between items-center space-x-4">
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
        </div>
        <div className="w-full flex justify-between items-center space-x-4 mt-4">
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
        </div>
        <div className="w-full flex justify-between items-center space-x-4 mt-4">
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
          <div className="bg-gray-300 h-32 sm:h-48 w-full rounded animate-pulse"></div>
        </div>
      </div>

      <div className="relative mt-2 px-5 sm:px-6 md:px-10 lg:px-12">
        <div className="bg-gray-300 h-32 sm:h-48 md:h-64 w-full max-w-[1500px] mx-auto rounded animate-pulse"></div>
      </div>
    </div>
  );
}
