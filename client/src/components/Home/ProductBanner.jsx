import { API_BASE_URL } from "../../lib/api";

export default function ProductBanner() {
  const iphone = `${API_BASE_URL}/public/iphone_fourteen.svg`;
  return (
    <div className="relative flex justify-center mt-4">
      <img src={iphone} alt="iphone-icon" />
    </div>
  );
}
