import { API_BASE_URL } from "../../lib/api";

export default function PromoTiles() {
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  return (
    <div className="relative mt-1 mx-5 cursor-pointer">
      <div className="w-full flex justify-between items-center space-x-4">
        <div className="relative">
          <img
            src={img("iphonepro.svg")}
            alt="iphone-img"
            className="w-full h-auto"
          />
        </div>
        <div className="relative">
          <img
            src={img("ipad_magical.svg")}
            alt="ipad-img"
            className="w-full h-auto"
          />
        </div>
      </div>

      <div className="w-full flex justify-between items-center space-x-4 mt-4">
        <div className="relative">
          <img
            src={img("airpods.svg")}
            alt="airpods-img"
            className="w-full h-auto"
          />
          <img
            src={img("airpodstext.svg")}
            alt="airpodstext-img"
            className="absolute top-[1%] left-1/2 transform -translate-x-1/2 w-auto h-auto"
          />
        </div>
        <div className="relative">
          <img
            src={img("watchblack.svg")}
            alt="watchblack-img"
            className="w-full h-auto"
          />
          <img
            src={img("watchblacktext.svg")}
            alt="watchblacktext-img"
            className="absolute top-[1%] left-1/2 transform -translate-x-1/2 w-auto h-auto"
          />
        </div>
      </div>

      <div className="w-full flex justify-between items-center space-x-4 mt-4">
        <div className="relative">
          <img
            src={img("watch_ultra.svg")}
            alt="watch_ultra-img"
            className="w-full h-auto"
          />
        </div>
        <div className="relative">
          <img src={img("card.svg")} alt="card-img" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
}
