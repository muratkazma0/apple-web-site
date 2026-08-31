import { getImageUrl } from "../../lib/api";

const AppleTvHero = () => {
  return (
    <div className="bg-gray-100">
      <div className="flex justify-center gap-1 sm:gap-2 md:gap-4 lg:gap-16 items-center mt-2 font-sans px-2 sm:px-4">
        <img
          src={getImageUrl("apple_tv_4k3.svg")}
          alt="Apple TV 4K"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
        <img
          src={getImageUrl("apple_tv_app3.svg")}
          alt="Apple TV App"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
        <img
          src={getImageUrl("apple_tv_plus3.svg")}
          alt="Apple TV+"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
        <img
          src={getImageUrl("homepod_mini3.svg")}
          alt="HomePod mini"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
        <img
          src={getImageUrl("home_app3.svg")}
          alt="Home App"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
        <img
          src={getImageUrl("accessiores3.svg")}
          alt="Accessories"
          className="w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-16 lg:h-16"
        />
      </div>

      <div className="w-full h-12 sm:h-14 lg:h-14 bg-[#0071E3] mt-4 flex items-center justify-center">
        <h1 className="text-white text-xs sm:text-sm md:text-base lg:text-base text-center px-2 sm:px-4">
          MLS Season Pass. Stream every Major League Soccer match. Coming soon.*
          Notify me
        </h1>
      </div>

      <div className="flex justify-center items-center mt-0 px-2 sm:px-4">
        <img
          src={getImageUrl("tv_luck.svg")}
          alt="Apple TV - Luck"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-4xl h-auto"
        />
      </div>

      <div className="flex justify-center items-center mt-2 sm:mt-4 md:mt-6 lg:mt-8 px-2 sm:px-4">
        <img
          src={getImageUrl("imac_music.svg")}
          alt="iMac Music Experience"
          className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-4xl h-auto"
        />
      </div>

      <div className="flex flex-col justify-center items-center -mt-4 sm:-mt-6 md:-mt-8 px-2 sm:px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-8xl font-extrabold text-center">
          The future hits home.
        </h1>

        <p className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-[700px] lg:h-[113px] mt-2 text-gray-600 font-semibold text-center text-xs sm:text-sm md:text-base lg:text-base">
          Simply connect your favorite devices and transform your house into a
          remarkably smart, convenient, and entertaining home. Control lights,
          locks, and thermostats with your iPhone — or just your voice. Play any
          song, in any room, from anywhere. And elevate movie night with
          theater-like picture and sound. All with the security and privacy of
          Apple.
        </p>

        <span className="text-gray-600 font-normal mt-10 mb-8 sm:mb-12 md:mb-16 lg:mb-16 text-center text-xs sm:text-sm">
          Stream Luck on the Apple TV app
        </span>
      </div>
    </div>
  );
};

export default AppleTvHero;
