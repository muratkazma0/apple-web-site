import { API_BASE_URL } from "../../lib/api";

export default function ProductBanner() {
  const iphone = `${API_BASE_URL}/public/iphone_fourteen.svg`;
  return (
    <div className="relative flex justify-center my-4 max-w-[1280px] mx-auto px-4 overflow-hidden">
      <img
        src={iphone}
        alt="iPhone 14 Banner"
        className="w-full h-auto object-contain rounded-xl"
      />
    </div>
  );
}
