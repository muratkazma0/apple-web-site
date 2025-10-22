export default function iPhoneHeroSkeleton() {
  return (
    <div className="bg-gray-100 overflow-x-hidden">
      <div className="bg-gray-100 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-12 mt-1 h-auto sm:h-25 px-4 sm:px-0">
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-gray-300 h-12 w-12 sm:h-auto sm:w-auto rounded animate-pulse"></div>
              <div className="bg-gray-300 h-3 w-16 mt-2 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-gray-300 h-12 w-12 sm:h-auto sm:w-auto rounded animate-pulse"></div>
              <div className="bg-gray-300 h-3 w-16 mt-2 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-gray-300 h-12 w-12 sm:h-auto sm:w-auto rounded animate-pulse"></div>
              <div className="bg-gray-300 h-3 w-16 mt-2 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center w-full h-auto -mb-24 sm:max-w-screen-2xl sm:h-[1135px]">
        <div className="bg-gray-300 h-64 sm:h-[1135px] w-full sm:max-w-screen-2xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-26 sm:max-w-screen-2xl sm:h-[930px]">
        <div className="bg-gray-300 h-64 sm:h-[930px] w-full sm:max-w-screen-2xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-1 sm:max-w-screen-2xl sm:h-[830px]">
        <div className="bg-gray-300 h-64 sm:h-[830px] w-full sm:max-w-screen-2xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-1 sm:max-w-screen-2xl sm:h-[838px]">
        <div className="bg-gray-300 h-64 sm:h-[838px] w-full sm:max-w-screen-2xl rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-18 px-4">
        <div className="bg-gray-300 h-8 sm:h-12 w-80 sm:w-96 rounded animate-pulse mb-6"></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-12 mt-6 w-full max-w-6xl">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-300 h-48 w-full rounded animate-pulse"
            ></div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center w-full max-w-screen-2xl aspect-[16/9] -mt-4 mx-auto">
        <div className="bg-gray-300 h-64 w-full rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-12 px-4 sm:px-0">
        <div className="bg-gray-300 h-8 sm:h-12 w-80 sm:w-96 rounded animate-pulse mb-4"></div>
        <div className="bg-gray-300 h-32 sm:h-48 w-full max-w-md sm:max-w-lg lg:max-w-none rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col sm:flex-row w-full mt-4 gap-4 sm:gap-6 px-4 sm:px-0 sm:ml-18">
        <div className="bg-gray-300 h-32 sm:h-48 w-full lg:max-w-2xl rounded animate-pulse"></div>
        <div className="bg-gray-300 h-32 sm:h-48 w-full lg:max-w-2xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-4 px-4 sm:px-0 sm:-ml-1">
        <div className="bg-gray-300 h-32 sm:h-48 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-18">
        <div className="bg-gray-300 h-8 sm:h-12 w-80 sm:w-96 rounded animate-pulse mb-6"></div>
        <div className="bg-gray-300 h-32 sm:h-48 w-64 sm:w-80 rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-2">
        <div className="bg-gray-300 h-32 sm:h-48 w-64 sm:w-80 rounded animate-pulse mb-4"></div>
        <div className="bg-gray-300 h-32 sm:h-48 w-64 sm:w-80 rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center text-center mt-6">
        <div className="bg-gray-300 h-4 w-48 rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col sm:flex-row justify-around gap-4 sm:gap-0 sm:-space-x-26 mt-18 px-4 sm:px-0">
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center mt-18 px-4 sm:px-0">
        <div className="bg-gray-300 h-8 sm:h-12 w-80 sm:w-96 rounded animate-pulse mb-6"></div>
        <div className="bg-gray-300 h-32 sm:h-48 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-6 px-4 sm:px-0">
        <div className="bg-gray-300 h-32 sm:h-48 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-18 px-4 sm:px-0">
        <div className="text-center">
          <div className="bg-gray-300 h-8 sm:h-12 w-80 sm:w-96 mx-auto rounded animate-pulse mb-6"></div>
          <div className="bg-gray-300 h-32 sm:h-48 w-full sm:w-auto rounded animate-pulse"></div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
        <div className="bg-gray-300 h-16 sm:h-20 w-full sm:w-auto rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-10 px-4 sm:px-0">
        <div className="bg-gray-300 h-32 sm:h-48 w-full sm:w-auto rounded animate-pulse"></div>
      </div>
    </div>
  );
}
