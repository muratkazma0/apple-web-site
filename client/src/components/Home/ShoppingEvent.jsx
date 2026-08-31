import { API_BASE_URL } from "../../lib/api";

export default function ShoppingEvent() {
  const devices = `${API_BASE_URL}/public/event_devices.svg`;

  return (
    <div className="bg-black text-white flex flex-col items-center justify-start pt-8 md:pt-16 pb-8 px-4 overflow-hidden">
      <div className="text-center z-10 max-w-3xl mx-auto space-y-3">
        <h1 className="text-[#F5F5F7] text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          Apple Shopping Event
        </h1>
        <p className="text-[#86868b] text-base sm:text-xl md:text-2xl font-normal max-w-xl mx-auto leading-relaxed">
          From November 25 to 28, get an Apple Gift Card when you buy an eligible product.
        </p>
        <div>
          <a
            href="#"
            className="text-[#2997ff] text-base sm:text-lg hover:underline inline-flex items-center gap-1 font-medium"
          >
            Get an early look &gt;
          </a>
        </div>
      </div>

      <div className="w-full max-w-5xl mt-6 md:mt-10 flex justify-center items-center">
        <img
          src={devices}
          alt="Apple Shopping Event Devices"
          className="w-full h-auto max-h-[60vh] object-contain"
        />
      </div>
    </div>
  );
}
