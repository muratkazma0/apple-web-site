import { API_BASE_URL } from "../../lib/api";

export default function HomeSlider() {
  const slider = `${API_BASE_URL}/public/home_slider.svg`;
  return (
    <div className="relative mt-2 px-5 sm:px-6 md:px-10 lg:px-12 cursor-pointer">
      <img
        src={slider}
        alt="home_slider-img"
        className="mx-auto w-full max-w-[1500px] h-auto"
      />
    </div>
  );
}
