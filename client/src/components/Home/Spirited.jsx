import { API_BASE_URL } from "../../lib/api";

export default function Spirited() {
  const bg = `${API_BASE_URL}/public/spireted.svg`;

  return (
    <div className="relative flex justify-center -mt-18">
      <h2
        className="absolute z-10 text-2xl sm:text-3xl md:text-4xl font-bold text-[#DED2B9]
                     top-45 left-6 sm:left-12 md:left-24 lg:left-60 xl:left-[320px]"
      >
        Will Ferrell
      </h2>

      <h2
        className="absolute z-10 text-2xl sm:text-3xl md:text-4xl font-bold text-[#DED2B9]
                     top-45 right-6 sm:right-12 md:right-24 lg:right-60 xl:right-[320px]"
      >
        Ryan Reynolds
      </h2>

      <p className="absolute mt-170 text-xl sm:text-2xl md:text-3xl text-gray-100 w-full text-center px-4">
        A new musical comedy based on a holiday classic.
      </p>
      <p className="absolute mt-185 text-lg sm:text-xl md:text-2xl text-gray-300 w-full text-center px-4">
        Now streaming
      </p>

      <img src={bg} alt="Spirited Movie Poster" className="max-w-full h-auto" />
    </div>
  );
}
