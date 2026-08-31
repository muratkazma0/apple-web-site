export default function AccessoriesSkeleton() {
  return (
    <div className="font-sans">
      <div className="flex justify-start ml-4 sm:ml-8 lg:ml-62 mt-4">
        <div className="bg-gray-300 h-6 sm:h-8 lg:h-8 w-32 sm:w-40 lg:w-48 rounded animate-pulse"></div>
      </div>

      <div className="mt-4 bg-gray-300 h-px"></div>

      <div className="bg-gray-100 flex items-center justify-center mt-0 flex-col lg:flex-row lg:-space-x-28 lg:ml-0">
        <div className="w-full lg:w-1/3 space-y-4 lg:ml-24 text-left px-4 lg:px-0">
          <div className="bg-gray-300 h-8 sm:h-12 lg:h-16 w-48 sm:w-64 lg:w-80 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-4 w-full max-w-[310px] rounded animate-pulse"></div>
          <div className="bg-blue-300 h-4 w-24 rounded animate-pulse"></div>
        </div>
        <div className="w-full lg:w-2/4 mt-4 lg:mt-0">
          <div className="bg-gray-300 h-48 sm:h-64 lg:h-80 w-full rounded animate-pulse"></div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center relative gap-2 mt-22">
        <div className="bg-gray-300 h-8 sm:h-12 lg:h-16 w-64 sm:w-80 lg:w-96 rounded animate-pulse"></div>
        <div className="relative w-2/5 mt-3">
          <div className="bg-gray-300 h-12 w-full rounded-lg animate-pulse"></div>
        </div>
      </div>

      <div className="flex flex-col items-center mt-8 mb-12 px-4">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-12 mb-4">
          <div className="bg-gray-300 h-6 w-32 rounded animate-pulse"></div>
          <div className="bg-gray-300 h-6 w-32 rounded animate-pulse"></div>
        </div>
        <div className="w-full sm:w-4/5 lg:w-3/5 bg-gray-300 h-px mb-8 mt-4"></div>
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 lg:gap-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="bg-gray-300 h-12 w-12 sm:h-16 sm:w-16 lg:h-auto lg:w-auto lg:w-16 lg:h-16 rounded animate-pulse"
            ></div>
          ))}
        </div>
        <div className="w-full sm:w-4/5 lg:w-3/5 bg-gray-300 h-px mt-8 lg:mt-12"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-8 sm:mt-12 lg:mt-16 px-4">
        <div className="bg-gray-300 h-6 sm:h-8 lg:h-12 w-48 sm:w-64 lg:w-80 rounded animate-pulse"></div>
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 mt-4 sm:mt-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-gray-300 h-32 sm:h-40 lg:h-48 w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-none lg:w-auto rounded-xl animate-pulse"
            ></div>
          ))}
        </div>
        <div className="bg-blue-300 h-4 w-32 rounded animate-pulse mt-3 sm:mt-4"></div>
      </div>

      <div className="flex justify-center items-center mt-8 sm:mt-12 lg:mt-16 px-4">
        <div className="bg-gray-300 h-48 sm:h-64 lg:h-80 w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-none lg:w-auto rounded-xl animate-pulse"></div>
      </div>

      {[
        { title: "Featured iPhone Accessories", count: 3 },
        { title: "Featured iPad Accessories", count: 3 },
        { title: "Apple Watch Bands", count: 3 },
        { title: "AirTag", count: 3 },
        { title: "Sound Essentials", count: 3 },
      ].map((section, sectionIndex) => (
        <div
          key={sectionIndex}
          className="flex flex-col justify-center items-center mt-8 sm:mt-12 lg:mt-16 px-4"
        >
          <div className="bg-gray-300 h-6 sm:h-8 lg:h-12 w-64 sm:w-80 lg:w-96 rounded animate-pulse"></div>
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8 mt-4 sm:mt-6">
            {Array.from({ length: section.count }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-300 h-32 sm:h-40 lg:h-48 w-full max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-none lg:w-auto rounded-xl animate-pulse"
              ></div>
            ))}
          </div>
          <div className="bg-blue-300 h-4 w-32 rounded animate-pulse mt-3 sm:mt-4"></div>
        </div>
      ))}
    </div>
  );
}
