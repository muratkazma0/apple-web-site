import { getImageUrl } from "../../lib/api";

export default function AccessoriesSearch() {
  return (
    <div className="flex flex-col items-center justify-center relative gap-2 mt-22">
      <h2 className="text-4xl font-medium text-gray-800 text-center">
        Find the accessories you&apos;re looking for.
      </h2>
      <div className="relative w-2/5 mt-3">
        <img
          src={getImageUrl("search_gray.svg")}
          alt="Search Icon"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        />
        <input
          type="text"
          placeholder="Search accessories"
          className="w-full p-3 pl-10 border border-gray-300 text-gray-700 rounded-lg"
        />
      </div>
    </div>
  );
}
