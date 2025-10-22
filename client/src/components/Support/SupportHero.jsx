import { getImageUrl } from "../../lib/api";

export default function SupportHero() {
  return (
    <div className="relative">
      <img
        src={getImageUrl("support1.svg")}
        alt="Support Banner"
        className="w-full -mt-3"
      />
      <h1 className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-2xl sm:text-3xl lg:text-4xl font-bold">
        Apple Support
      </h1>
    </div>
  );
}
