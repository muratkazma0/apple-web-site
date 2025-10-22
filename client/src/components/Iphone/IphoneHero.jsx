import { useState, useEffect } from "react";
import { API_BASE_URL } from "../../lib/api";
import IphoneHeroSkeleton from "./IphoneHeroSkeleton";

const IphoneHero = () => {
  const [loading, setLoading] = useState(true);
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <IphoneHeroSkeleton />;
  }

  return (
    <div className="bg-gray-100 overflow-x-hidden">
      <div className="bg-gray-100 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-12 mt-1 h-auto sm:h-25 px-4 sm:px-0">
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          <img
            src={img("iphone14_pro_6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("iphone14_6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("iphone13_6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("iphone_se_6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
        </div>
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          <img
            src={img("iphone12_6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("compare6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("airpods6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("airtag6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
        </div>
        <div className="grid grid-cols-4 sm:flex gap-4 sm:gap-12">
          <img
            src={img("accessories6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("apple_card6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("ios_16.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
          <img
            src={img("shop_iphone6.svg")}
            alt="iphone_devices"
            className="w-full h-12 sm:h-auto sm:w-auto object-contain"
          />
        </div>
      </div>

      <div className="flex justify-center items-center w-full h-auto -mb-24 sm:max-w-screen-2xl sm:h-[1135px]">
        <img
          src={img("big_and_bigger.svg")}
          alt="apple-img"
          className="w-full h-auto sm:w-auto sm:h-full"
        />
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-26 sm:max-w-screen-2xl sm:h-[930px]">
        <img
          src={img("pro_beyond.svg")}
          alt="apple-img"
          className="w-full h-auto sm:w-auto sm:h-full"
        />
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-1 sm:max-w-screen-2xl sm:h-[830px]">
        <img
          src={img("love_the_power.svg")}
          alt="apple-img"
          className="w-full h-auto sm:w-auto sm:h-full"
        />
      </div>

      <div className="flex justify-center items-center w-full h-auto mt-1 sm:max-w-screen-2xl sm:h-[838px]">
        <img
          src={img("iphone_14_tour.svg")}
          alt="apple-img"
          className="w-full h-auto sm:w-auto sm:h-full"
        />
      </div>

      <div className="flex flex-col justify-center items-center mt-18 px-4">
        <h1 className="text-2xl sm:text-4xl font-bold text-black text-center">
          Which iPhone is right for you?
        </h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-12 mt-6 w-full max-w-6xl">
          <img
            className="rounded-xl w-full"
            src={img("iphone14_pro_7.svg")}
            alt="iPhone 14 Pro"
          />
          <img
            className="rounded-xl w-full"
            src={img("iphone14_2_7.svg")}
            alt="iPhone 14"
          />
          <img
            className="rounded-xl w-full"
            src={img("iphone13_7.svg")}
            alt="iPhone 13"
          />
          <img
            className="rounded-xl w-full"
            src={img("iphone_se_7.svg")}
            alt="iPhone SE"
          />
        </div>
      </div>

      <div className="flex justify-center items-center w-full max-w-screen-2xl aspect-[16/9] -mt-4 mx-auto">
        <img
          src={img("give_wow_7.svg")}
          alt="apple-img"
          className="w-full h-full"
        />
      </div>

      <div className="flex space-y-4 flex-col justify-center items-center mt-12 px-4 sm:px-0">
        <h1 className="text-2xl sm:text-4xl font-bold text-black text-center sm:text-left">
          Ways to Buy iPhone
        </h1>
        <img
          src={img("save_up.svg")}
          alt="iphone-product-image"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex flex-col sm:flex-row w-full mt-4 gap-4 sm:gap-6 px-4 sm:px-0 sm:ml-18">
        <div className="max-w-2xl flex justify-center items-center">
          <img
            src={img("trade_in.svg")}
            alt="iphone-product-image"
            className="w-full"
          />
        </div>
        <div className="max-w-2xl flex justify-center items-center">
          <img
            src={img("get_iphone.svg")}
            alt="iphone-product-image"
            className="w-full"
          />
        </div>
      </div>

      <div className="flex justify-center items-center mt-4 px-4 sm:px-0 sm:-ml-1">
        <img
          src={img("why_apple.svg")}
          alt="why-apple"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex flex-col justify-center items-center mt-18">
        <h1 className="text-4xl font-bold text-black">Featured Accessories</h1>
        <div className="flex justify-around items-center gap-12 mt-6">
          <img
            className="rounded-xl"
            src={img("magsafe_8.svg")}
            alt="airpods"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center mt-2">
        <img src={img("airtag_8.svg")} alt="airtag-img" />
        <img src={img("magic_runs.svg")} alt="airtag-img" />
      </div>

      <div className="flex justify-center text-center mt-6">
        <p className="text-blue-500"> Shop all iPhone accessories</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-around gap-4 sm:gap-0 sm:-space-x-26 mt-18 px-4 sm:px-0">
        <img
          src={img("delivery1.svg")}
          alt="airtag-img"
          className="w-full sm:w-auto"
        />
        <img
          src={img("delivery2.svg")}
          alt="airtag-img"
          className="w-full sm:w-auto"
        />
        <img
          src={img("delivery3.svg")}
          alt="airtag-img"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex flex-col justify-center items-center mt-18 px-4 sm:px-0">
        <h1 className="text-2xl sm:text-4xl font-bold text-black text-center">
          What makes an iPhone an iPhone?{" "}
        </h1>
        <div className="flex justify-around items-center gap-12 mt-6 w-full">
          <img
            className="rounded-xl w-full sm:w-auto"
            src={img("phones.svg")}
            alt="airpods"
          />
        </div>
      </div>

      <div className="flex justify-center items-center mt-6 px-4 sm:px-0">
        <img
          className="rounded-xl w-full sm:w-auto"
          src={img("switching.svg")}
          alt="airpods"
        />
      </div>

      <div className="flex justify-center items-center mt-18 px-4 sm:px-0">
        <h1 className="text-center text-2xl sm:text-4xl font-bold text-black">
          Get more out of your iPhone.
          <div className="flex justify-around items-center gap-12 mt-6 w-full">
            <img
              src={img("get_one.svg")}
              alt="iphone-get-img"
              className="w-full sm:w-auto"
            />
          </div>
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <img
          src={img("tv_plus8.svg")}
          alt="HomePad Apple"
          className="w-full sm:w-auto"
        />
        <img
          src={img("music_plus.svg")}
          alt="Cinematic Apple"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <img
          src={img("news_plus.svg")}
          alt="HomePad Apple"
          className="w-full sm:w-auto"
        />
        <img
          src={img("arcade_plus.svg")}
          alt="Cinematic Apple"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6 px-4 sm:px-0">
        <img
          src={img("fitness_plus.svg")}
          alt="HomePad Apple"
          className="w-full sm:w-auto"
        />
        <img
          src={img("gift_card_plus.svg")}
          alt="Cinematic Apple"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="flex justify-center items-center mt-10 px-4 sm:px-0">
        <img
          src={img("resarch.svg")}
          alt="Resarch Apple"
          className="w-full sm:w-auto"
        />
      </div>
    </div>
  );
};

export default IphoneHero;
