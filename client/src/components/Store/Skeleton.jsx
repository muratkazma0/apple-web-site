export default function StoreSkeleton() {
  return (
    <div className="font-sans mt-2 -mb-12">
      <div className="flex justify-center items-center px-4">
        <div className="bg-gray-300 h-4 sm:h-6 md:h-8 w-80 sm:w-96 mx-auto rounded animate-pulse"></div>
      </div>

      <div className="w-full bg-gray-100 py-6 mt-12">
        <div className="flex flex-col items-start px-4 sm:px-8 md:px-16 lg:ml-66 xl:ml-66 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          <div className="bg-gray-300 h-8 sm:h-12 md:h-16 w-64 sm:w-80 lg:w-96 rounded animate-pulse"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 px-4 sm:px-8 md:px-16 lg:ml-240 xl:ml-240 mt-8 sm:mt-12 md:mt-16 lg:-mt-20 xl:-mt-20">
          <div className="flex items-center gap-2">
            <div className="bg-gray-300 h-6 w-6 sm:h-8 sm:w-8 rounded animate-pulse"></div>
            <div className="flex flex-col">
              <div className="bg-gray-300 h-4 w-32 mb-2 rounded animate-pulse"></div>
              <div className="bg-blue-300 h-3 w-24 rounded animate-pulse"></div>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:mt-2 xl:mt-2">
            <div className="bg-gray-300 h-6 w-6 sm:h-8 sm:w-8 rounded animate-pulse"></div>
            <div className="flex flex-col">
              <div className="bg-gray-300 h-4 w-32 mb-2 rounded animate-pulse"></div>
              <div className="bg-blue-300 h-3 w-24 rounded animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-5 xl:grid-cols-10 gap-4 sm:gap-6 px-4 sm:px-6 mt-8 sm:mt-12 md:mt-16 lg:mt-20 lg:ml-56 xl:ml-56">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-gray-300 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded animate-pulse"></div>
              <div className="bg-gray-300 h-3 w-12 mt-1 sm:mt-2 rounded animate-pulse"></div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="bg-gray-300 h-6 sm:h-8 md:h-10 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="bg-gray-300 h-6 sm:h-8 md:h-10 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="bg-gray-300 h-6 sm:h-8 md:h-10 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="bg-gray-300 h-6 sm:h-8 md:h-10 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <div className="bg-gray-300 h-6 sm:h-8 md:h-10 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
            <div className="bg-gray-300 h-32 w-full sm:w-64 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
