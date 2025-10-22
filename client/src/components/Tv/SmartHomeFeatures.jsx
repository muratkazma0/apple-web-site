import { getImageUrl } from "../../lib/api";

const SmartHomeFeatures = () => {
  return (
    <div className="bg-gray-100 font-sans -mb-14">
      <div className="flex justify-center items-center gap-1 sm:gap-2 md:gap-4 lg:gap-6 mt-0 px-2 sm:px-4">
        <img
          src={getImageUrl("room_filling.svg")}
          alt="HomePod - Room Filling Sound"
          className="w-full max-w-[150px] sm:max-w-[200px] md:max-w-[250px] lg:w-auto lg:max-w-none"
        />
        <img
          src={getImageUrl("apple_cinematic.svg")}
          alt="Apple Cinematic Experience"
          className="w-full max-w-[150px] sm:max-w-[200px] md:max-w-[250px] lg:w-auto lg:max-w-none"
        />
      </div>

      <div className="flex justify-center items-center mt-4 px-2 sm:px-4">
        <img
          src={getImageUrl("the_foundation.svg")}
          alt="Smart Home Foundation - Home App Interface"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-auto lg:max-w-none h-auto"
        />
      </div>

      <div className="flex justify-center items-center mt-6">
        <a
          href="#"
          className="text-blue-600 hover:underline text-lg font-medium"
        >
          Learn more
        </a>
      </div>

      <div className="flex justify-center item-center mt-8 sm:mt-10 md:mt-12 lg:mt-12 px-2 sm:px-4">
        <h1 className="text-center w-full max-w-[696px] h-[140px] text-lg sm:text-xl md:text-2xl lg:text-5xl font-bold text-black">
          Every reason to turn your house into a smart home.
        </h1>
      </div>

      <div className="flex justify-center items-center gap-1 sm:gap-2 md:gap-4 lg:gap-8 px-2 sm:px-4">
        <img
          src={getImageUrl("home_from.svg")}
          alt="Smart Home Control"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
        <img
          src={getImageUrl("seam.svg")}
          alt="Seamless Integration"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
        <img
          src={getImageUrl("run_it.svg")}
          alt="Run Everything"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
      </div>

      <div className="flex justify-center mt-6">
        <img
          src={getImageUrl("next_back.svg")}
          alt="Navigation Controls"
          className="w-16 h-16"
        />
      </div>

      <div className="flex justify-center item-center mt-12 sm:mt-16 md:mt-20 lg:mt-20 px-2 sm:px-4">
        <h1 className="text-center w-full max-w-[696px] h-[140px] text-lg sm:text-xl md:text-2xl lg:text-5xl font-bold text-black">
          Accessories. Around your home and across your devices.{" "}
          <span className="text-blue-600 text-sm sm:text-base md:text-lg lg:text-lg font-normal">
            Shop accessories
          </span>
        </h1>
      </div>

      <div className="flex justify-center items-center gap-1 sm:gap-2 md:gap-4 lg:gap-8 mt-6 sm:mt-8 md:mt-10 px-2 sm:px-4">
        <img
          src={getImageUrl("entry.svg")}
          alt="Entry Accessories"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
        <img
          src={getImageUrl("comfort.svg")}
          alt="Comfort Accessories"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
        <img
          src={getImageUrl("security.svg")}
          alt="Security Accessories"
          className="w-full max-w-[120px] sm:max-w-[150px] md:max-w-[180px] lg:w-auto lg:max-w-none"
        />
      </div>

      <div className="flex justify-center mt-6">
        <img
          src={getImageUrl("next_back.svg")}
          alt="Navigation Controls"
          className="w-16 h-16"
        />
      </div>

      <div className="flex justify-center item-center mt-8 sm:mt-10 md:mt-12 lg:mt-12 px-2 sm:px-4">
        <h1 className="text-center w-full max-w-[796px] h-[140px] text-lg sm:text-xl md:text-2xl lg:text-5xl font-bold text-black">
          Watch, sing, play, and work out. On the big screen.
        </h1>
      </div>

      <div className="flex justify-center items-center gap-8 mt-6 sm:mt-8 md:mt-10 lg:mt-10 px-2 sm:px-4">
        <img
          src={getImageUrl("screen.svg")}
          alt="Big Screen Entertainment"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-auto lg:max-w-none h-auto"
        />
      </div>

      <div className="flex justify-center items-center gap-8 mt-6 sm:mt-8 md:mt-10 lg:mt-10 px-2 sm:px-4">
        <img
          src={getImageUrl("music_arcade.svg")}
          alt="Music and Arcade"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-auto lg:max-w-none h-auto"
        />
      </div>

      <div className="flex justify-center mt-6">
        <img src={getImageUrl("give_wow3.svg")} alt="Give Wow Experience" />
      </div>
    </div>
  );
};

export default SmartHomeFeatures;
