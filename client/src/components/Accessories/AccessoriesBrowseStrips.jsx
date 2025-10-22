import { getImageUrl } from "../../lib/api";

export default function AccessoriesBrowseStrips() {
  return (
    <div className="flex flex-col items-center mt-8 mb-12 px-4">
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 lg:gap-12 mb-4">
        <h1 className="font-normal text-lg sm:text-xl lg:text-2xl">
          Browse by Product
        </h1>
        <h1 className="font-normal text-lg sm:text-xl lg:text-2xl text-gray-400">
          Browse by Category
        </h1>
      </div>
      <hr className="w-full sm:w-4/5 lg:w-3/5 border-t border-gray-300 mb-8 mt-4" />
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 lg:gap-6">
        <img
          src={getImageUrl("mac5.svg")}
          alt="Mac"
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-auto lg:h-auto"
        />
        <img
          src={getImageUrl("ipad5.svg")}
          alt="iPad"
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-auto lg:h-auto"
        />
        <img
          src={getImageUrl("iphone5.svg")}
          alt="iPhone"
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-auto lg:h-auto"
        />
        <img
          src={getImageUrl("watch5.svg")}
          alt="Watch"
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-auto lg:h-auto"
        />
        <img
          src={getImageUrl("tv5.svg")}
          alt="TV"
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-auto lg:h-auto"
        />
      </div>
      <hr className="w-full sm:w-4/5 lg:w-3/5 border-t border-gray-300 mt-8 lg:mt-12" />
    </div>
  );
}
