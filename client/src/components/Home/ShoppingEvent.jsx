import { API_BASE_URL } from "../../lib/api";

export default function ShoppingEvent() {
  const devices = `${API_BASE_URL}/public/event_devices.svg`;

  return (
    <div className="bg-black min-h-[50vh] sm:min-h-screen flex flex-col items-center justify-start pt-3 sm:pt-10 relative">
      <div className="text-center z-10 px-4 sm:px-8 md:px-16 lg:px-32">
        <h1 className="text-[#F5F5F7] text-2xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4">
          Apple Shopping Event
        </h1>
        <p className="text-[#6E6E73] text-sm sm:text-xl md:text-2xl mb-3 sm:mb-6">
          From November 25 to 28, get an Apple Gift <br /> Card when you buy an
          eligible product.
        </p>
        <a
          href="#"
          className="text-blue-500 text-xs sm:text-lg hover:text-blue-400"
        >
          Get an early look
        </a>
      </div>

      <div className="flex justify-start items-center -ml-8 -mt-8 sm:justify-center sm:ml-0 sm:pl-0 sm:mr-44 sm:-mt-24 md:-mt-32 lg:-mt-44 w-full">
        <img
          src={devices}
          alt="iPad"
          className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] xl:w-[1500px] h-auto max-h-[25vh] sm:max-h-screen object-contain"
        />
      </div>
    </div>
  );
}
