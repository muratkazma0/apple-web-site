export default function TvSkeleton() {
  return (
    <div className="bg-gray-100 font-sans">
      <div className="flex justify-center gap-4 md:gap-8 lg:gap-20 items-center mt-2 px-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-gray-300 h-8 w-8 md:h-12 md:w-12 lg:h-16 lg:w-16 rounded animate-pulse"
          ></div>
        ))}
      </div>

      <div className="w-full h-14 bg-[#0071E3] mt-4 flex items-center justify-center">
        <div className="bg-blue-200 h-4 w-80 md:w-96 rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-0 px-4">
        <div className="bg-gray-300 h-32 md:h-48 lg:h-64 w-full max-w-4xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-2 px-4">
        <div className="bg-gray-300 h-32 md:h-48 lg:h-64 w-full max-w-4xl rounded animate-pulse"></div>
      </div>

      <div className="flex flex-col justify-center items-center -mt-8 px-4">
        <div className="bg-gray-300 h-8 md:h-12 lg:h-16 w-64 md:w-80 lg:w-96 rounded animate-pulse mb-4"></div>
        <div className="bg-gray-300 h-4 md:h-6 w-full max-w-[800px] rounded animate-pulse mb-4"></div>
        <div className="bg-gray-300 h-3 w-48 rounded animate-pulse mb-16"></div>
      </div>

      <div className="flex justify-center items-center gap-2 md:gap-4 lg:gap-6 mt-0 px-4">
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-sm md:max-w-md lg:max-w-lg rounded animate-pulse"></div>
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-sm md:max-w-md lg:max-w-lg rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-4 px-4">
        <div className="bg-gray-300 h-32 md:h-48 lg:h-64 w-full max-w-4xl lg:max-w-6xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center mt-6">
        <div className="bg-blue-300 h-4 w-20 rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center item-center mt-12 px-4">
        <div className="bg-gray-300 h-8 md:h-12 lg:h-16 w-full max-w-[696px] rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center gap-2 md:gap-4 lg:gap-8 px-4">
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center mt-6">
        <div className="bg-gray-300 h-16 w-16 rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center item-center mt-20 px-4">
        <div className="bg-gray-300 h-8 md:h-12 lg:h-16 w-full max-w-[696px] rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center gap-2 md:gap-4 lg:gap-8 mt-10 px-4">
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
        <div className="bg-gray-300 h-24 md:h-32 lg:h-40 w-full max-w-xs md:max-w-sm lg:max-w-md rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center mt-6">
        <div className="bg-gray-300 h-16 w-16 rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center item-center mt-12 px-4">
        <div className="bg-gray-300 h-8 md:h-12 lg:h-16 w-full max-w-[796px] rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center gap-8 mt-10 px-4">
        <div className="bg-gray-300 h-32 md:h-48 lg:h-64 w-full max-w-4xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center items-center gap-8 mt-10 px-4">
        <div className="bg-gray-300 h-32 md:h-48 lg:h-64 w-full max-w-4xl rounded animate-pulse"></div>
      </div>

      <div className="flex justify-center mt-6">
        <div className="bg-gray-300 h-16 w-16 rounded animate-pulse"></div>
      </div>
    </div>
  );
}
