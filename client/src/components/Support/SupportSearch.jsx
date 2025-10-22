import { getImageUrl } from "../../lib/api";

export default function SupportSearch() {
  return (
    <div className="mt-16 sm:mt-20 lg:mt-22 relative text-center px-4">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-gray-800">
        Search for topics
      </h2>
      <div className="relative mt-3 w-full sm:w-3/4 lg:w-1/2 mx-auto">
        <img
          src={getImageUrl("search_gray.svg")}
          alt="Search Icon"
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4"
        />
        <input
          type="text"
          placeholder="Search Support"
          className="w-full p-2 sm:p-3 pl-12 lg:pl-10 border border-gray-300 rounded text-gray-700"
        />
      </div>
    </div>
  );
}
