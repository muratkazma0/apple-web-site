import { getImageUrl } from "../../lib/api";

export default function SupportFeatures() {
  return (
    <div>
      <div className="mt-8 sm:mt-10 lg:mt-12 flex flex-col lg:flex-row items-center justify-center bg-white p-4 lg:-space-x-64 lg:ml-24">
        <div className="w-full lg:w-1/2 p-1 flex justify-center mb-4 lg:mb-0">
          <img
            src={getImageUrl("update_ios.svg")}
            alt="iOS Update"
            className="max-w-xs sm:max-w-sm"
          />
        </div>
        <div className="w-full lg:w-2/5 lg:ml-40 text-center lg:text-left">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-black mb-2">
            Update to iOS 16
          </h3>
          <p className="text-gray-600 mb-3 text-sm sm:text-base">
            Explore all-new personalization features,{" "}
            <br className="hidden sm:block" /> privacy and security
            enhancements, <br className="hidden sm:block" />
            and more ways to communicate seamlessly.
          </p>
          <a
            href="#"
            className="text-blue-500 font-medium hover:underline text-sm"
          >
            Learn how to get the latest
          </a>
        </div>
      </div>

      <div className="mt-1">
        <img
          className=""
          src={getImageUrl("get_support.svg")}
          alt="getSupport"
        />
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center mt-6 lg:-space-x-28 lg:ml-26 px-4">
        <div className="w-full lg:w-1/3 space-y-4 text-center lg:text-left mb-6 lg:mb-0">
          <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-800">
            Trade in with Apple
          </h1>
          <p className="max-w-sm mx-auto lg:mx-0 lg:w-[300px] text-gray-700">
            Turn an eligible device into credit towards a new one, or recycle it
            for free. Apple Trade In is good for you and the planet.
          </p>
          <a href="" className="text-blue-600">
            Learn more
          </a>
        </div>
        <div className="w-full lg:w-1/3 lg:ml-16">
          <img
            src={getImageUrl("trade_apple.svg")}
            alt="Trade with Apple"
            className="max-w-full h-auto"
          />
        </div>
      </div>

      <hr className="mt-26 bg-gray-300 border-0 h-px" />

      <div className="flex flex-col lg:flex-row items-center justify-center mt-8 sm:mt-10 lg:mt-12 lg:-space-x-28 lg:ml-20 px-4">
        <div className="w-full lg:w-1/3 mb-6 lg:mb-0">
          <img
            src={getImageUrl("accident_apple.svg")}
            alt="Accident with Apple"
            className="max-w-full h-auto"
          />
        </div>
        <div className="w-full lg:w-1/3 space-y-4 text-center lg:text-left lg:ml-16">
          <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-800">
            Accidents happen.
          </h1>
          <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-800">
            AppleCare+ covers <br /> them.
          </h1>
          <p className="max-w-sm mx-auto lg:mx-0 lg:w-[320px] text-gray-700">
            Get unlimited repairs for accidental damage protection, 24/7
            priority access to Apple experts, and more.
          </p>
          <a href="" className="text-blue-600">
            Learn more about AppleCare+
          </a>
        </div>
      </div>

      <hr className="mt-26 bg-gray-300 border-0 h-px" />

      <div className="flex flex-col lg:flex-row items-center justify-center mt-6 lg:-space-x-28 lg:ml-26 px-4">
        <div className="w-full lg:w-1/3 space-y-4 text-center lg:text-left mb-6 lg:mb-0">
          <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-800">
            My Support
          </h1>
          <p className="max-w-sm mx-auto lg:mx-0 lg:w-[320px] text-gray-700">
            Get up to date information about your Apple products in one place
            including repairs, tech support cases, and much more.
          </p>
          <a href="" className="text-blue-600">
            Sign in to My Support
          </a>
        </div>
        <div className="w-full lg:w-1/3 lg:ml-16">
          <img
            src={getImageUrl("my_support.svg")}
            alt="My Support Apple"
            className="max-w-full h-auto"
          />
        </div>
      </div>

      <hr className="mt-26 bg-gray-300 border-0 h-px" />
    </div>
  );
}
