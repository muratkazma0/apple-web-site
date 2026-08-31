import { API_BASE_URL } from "../../lib/api";

export default function PromoTiles() {
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 my-4 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-black flex justify-center items-center">
          <img
            src={img("iphonepro.svg")}
            alt="iPhone Pro Promo"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 flex justify-center items-center">
          <img
            src={img("ipad_magical.svg")}
            alt="iPad Promo"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-black flex justify-center items-center">
          <img
            src={img("airpods.svg")}
            alt="AirPods Promo"
            className="w-full h-auto object-cover"
          />
          <img
            src={img("airpodstext.svg")}
            alt="AirPods Text"
            className="absolute top-[6%] left-1/2 transform -translate-x-1/2 w-3/4 sm:w-1/2 h-auto"
          />
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-black flex justify-center items-center">
          <img
            src={img("watchblack.svg")}
            alt="Watch Black Promo"
            className="w-full h-auto object-cover"
          />
          <img
            src={img("watchblacktext.svg")}
            alt="Watch Black Text"
            className="absolute top-[6%] left-1/2 transform -translate-x-1/2 w-3/4 sm:w-1/2 h-auto"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 flex justify-center items-center">
          <img
            src={img("watch_ultra.svg")}
            alt="Watch Ultra Promo"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 flex justify-center items-center">
          <img
            src={img("card.svg")}
            alt="Apple Card Promo"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
