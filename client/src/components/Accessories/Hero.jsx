import { getImageUrl } from "../../lib/api";

export default function AccessoriesHero() {
  return (
    <div>
      <div className="flex justify-start ml-4 sm:ml-8 lg:ml-62 mt-4">
        <h1 className="text-xl sm:text-2xl font-bold text-black">
          Accessories
        </h1>
      </div>

      <hr className="mt-4 bg-gray-300 border-0 h-px" />

      <div className="bg-gray-100 flex items-center justify-center mt-0 flex-col lg:flex-row lg:-space-x-28 lg:ml-0">
        <div className="w-full lg:w-1/3 space-y-4 lg:ml-24 text-left px-4 lg:px-0">
          <h1 className="font-semibold text-3xl sm:text-4xl lg:text-6xl text-gray-800">
            Mix. Match. Magsafe.
          </h1>
          <p className="w-full max-w-[310px] text-gray-700">
            Snap on a case, wallet, wireless charger, or battery pack.
          </p>
          <a href="#" className="text-blue-600">
            Shop Magsafe
          </a>
        </div>
        <div className="w-full lg:w-2/4 mt-4 lg:mt-0">
          <img
            src={getImageUrl("magsafe.svg")}
            alt="Magsafe"
            className="w-full h-auto lg:ml-33"
          />
        </div>
      </div>
    </div>
  );
}
