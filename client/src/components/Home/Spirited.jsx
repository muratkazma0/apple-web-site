import { API_BASE_URL } from "../../lib/api";

export default function Spirited() {
  const bg = `${API_BASE_URL}/public/spireted.svg`;

  return (
    <div className="relative w-full max-w-[1280px] mx-auto my-4 overflow-hidden rounded-xl bg-black">
      <div className="relative w-full">
        <img
          src={bg}
          alt="Spirited Movie Poster"
          className="w-full h-auto object-cover min-h-[300px]"
        />

        {/* Top Actor Names Overlay */}
        <div className="absolute top-[8%] left-0 right-0 px-4 flex justify-between max-w-4xl mx-auto text-[#DED2B9] font-bold text-lg sm:text-2xl md:text-4xl pointer-events-none">
          <span>Will Ferrell</span>
          <span>Ryan Reynolds</span>
        </div>

        {/* Bottom Subtitle Overlay */}
        <div className="absolute bottom-[8%] left-0 right-0 px-4 text-center space-y-1">
          <p className="text-sm sm:text-xl md:text-2xl font-semibold text-white drop-shadow">
            A new musical comedy based on a holiday classic.
          </p>
          <p className="text-xs sm:text-base md:text-lg text-gray-300 font-medium drop-shadow">
            Now streaming
          </p>
        </div>
      </div>
    </div>
  );
}
