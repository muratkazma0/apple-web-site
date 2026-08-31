export default function SupportSkeleton() {
  return (
    <div className="relative mt-2 font-sans">
      <div className="relative">
        <div className="bg-gray-300 h-64 sm:h-80 lg:h-96 w-full rounded animate-pulse"></div>
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-gray-400 h-8 sm:h-12 lg:h-16 w-48 sm:w-64 lg:w-80 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="flex justify-center items-center space-x-14 mt-10">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <div className="p-4 rounded-full">
              <div className="bg-gray-300 h-16 w-16 rounded animate-pulse"></div>
            </div>
            <div className="bg-gray-300 h-4 w-12 mt-2 rounded animate-pulse"></div>
          </div>
        ))}
      </div>

      <div className="mt-22 bg-gray-300 h-px"></div>

      <div className="mt-18 px-6 text-center">
        <div className="flex justify-center space-x-24">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="bg-gray-300 h-12 w-12 mb-2 rounded animate-pulse"></div>
              <div className="bg-gray-300 h-4 w-24 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-22 relative text-center">
        <div className="bg-gray-300 h-8 sm:h-12 lg:h-16 w-64 sm:w-80 lg:w-96 mx-auto rounded animate-pulse"></div>
        <div className="relative mt-3 w-1/2 mx-auto">
          <div className="bg-gray-300 h-10 w-full rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-12 flex items-center justify-center bg-white -space-x-64 ml-24">
        <div className="w-1/2 p-1 flex justify-center">
          <div className="bg-gray-300 h-48 w-48 rounded-lg animate-pulse"></div>
        </div>
        <div className="w-2/5 ml-40">
          <div className="bg-gray-300 h-8 w-48 mb-2 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-full mb-3 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-32 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-1">
        <div className="bg-gray-300 h-32 sm:h-48 lg:h-64 w-full rounded animate-pulse"></div>
      </div>

      <div className="flex items-center justify-center mt-6 -space-x-28 ml-26">
        <div className="w-1/3 space-y-4 text-left">
          <div className="bg-gray-300 h-8 w-48 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-64 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-24 rounded animate-pulse"></div>
        </div>
        <div className="w-1/3 ml-16">
          <div className="bg-gray-300 h-48 w-full rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex items-center justify-center mt-12 -space-x-28 ml-20">
        <div className="w-1/3">
          <div className="bg-gray-300 h-48 w-full rounded animate-pulse"></div>
        </div>
        <div className="w-1/3 space-y-4 text-left ml-16">
          <div className="bg-gray-300 h-8 w-48 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-8 w-56 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-64 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-32 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex items-center justify-center mt-6 -space-x-28 ml-26">
        <div className="w-1/3 space-y-4 text-left">
          <div className="bg-gray-300 h-8 w-32 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-64 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-32 rounded animate-pulse"></div>
        </div>
        <div className="w-1/3 ml-16">
          <div className="bg-gray-300 h-48 w-full rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex items-center justify-center mt-6">
        <div className="space-y-2 text-center">
          <div className="bg-gray-300 h-6 w-48 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 max-w-4xl rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-64 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex items-center justify-center mt-6 mb-40">
        <div className="space-y-2 text-center">
          <div className="bg-gray-300 h-6 w-48 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 max-w-4xl rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-64 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex items-center justify-center mt-12 -space-x-40 ml-20">
        <div className="w-1/3">
          <div className="bg-gray-300 h-48 w-full rounded animate-pulse"></div>
        </div>
        <div className="w-1/3 space-y-2 text-left ml-4 -mt-12">
          <div className="bg-gray-300 h-8 w-48 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-24 rounded animate-pulse"></div>
        </div>
      </div>

      <div className="mt-26 bg-gray-300 h-px"></div>

      <div className="flex flex-col items-center mt-12">
        <div className="bg-gray-300 h-6 w-48 mb-4 rounded animate-pulse"></div>
        <div className="space-y-2 text-center">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-gray-300 h-4 w-96 rounded animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
