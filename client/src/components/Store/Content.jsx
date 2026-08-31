import { API_BASE_URL } from "../../lib/api";

export default function StoreContent() {
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  return (
    <div className="font-sans mt-2 mb-10">
      <div className="flex justify-center items-center px-4 py-3 bg-gray-50 border-b border-gray-200">
        <h1 className="text-xs sm:text-sm text-center text-gray-700 max-w-3xl">
          The Apple Shopping Event is coming. From November 25 to 28 get an
          Apple Gift Card when you buy an eligible product.
        </h1>
      </div>

      <div className="w-full bg-gray-100 py-8">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between px-4 sm:px-8 mt-4 sm:mt-8 gap-6">
          <div className="flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight">
              Store.{" "}
              <span className="text-gray-500 font-semibold block sm:inline">
                The best way to buy the products you love.
              </span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-4 text-xs sm:text-sm text-gray-800">
            <div className="flex items-center gap-3">
              <img
                src={img("need_shopping.svg")}
                alt="Need Shopping Help?"
                className="w-7 h-7 sm:w-8 sm:h-8"
              />
              <div className="flex flex-col">
                <h2 className="font-medium">Need Shopping help?</h2>
                <a
                  href="#"
                  className="text-blue-600 hover:underline font-normal"
                >
                  Ask a Specialist
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={img("visit_Apple.svg")}
                alt="Visit an Apple Store"
                className="w-7 h-7 sm:w-8 sm:h-8"
              />
              <div className="flex flex-col">
                <h2 className="font-medium">Visit an Apple Store</h2>
                <a
                  href="#"
                  className="text-blue-600 hover:underline font-normal"
                >
                  Find one near you
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Category Icons Row */}
        <div className="max-w-[1280px] mx-auto flex overflow-x-auto gap-6 sm:gap-8 px-4 sm:px-8 mt-8 sm:mt-12 py-4 scrollbar-none">
          {[
            { src: "mac_menu2.svg", label: "Mac" },
            { src: "iphone_menu2.svg", label: "iPhone" },
            { src: "ipad_menu2.svg", label: "iPad" },
            { src: "apple_watch2.svg", label: "Apple Watch" },
            { src: "airpods2.svg", label: "AirPods" },
            { src: "airtag.svg", label: "AirTag" },
            { src: "appletv_4k.svg", label: "Apple TV 4K" },
            { src: "homepad.svg", label: "HomePod mini" },
          ].map((category, index) => (
            <div key={index} className="flex flex-col items-center flex-shrink-0 cursor-pointer group">
              <img
                src={img(category.src)}
                alt={category.label}
                className="h-10 w-auto sm:h-12 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-xs font-medium mt-2 text-center text-gray-900">
                {category.label}
              </span>
            </div>
          ))}
        </div>

        {/* The Latest Section */}
        <div className="max-w-[1280px] mx-auto mt-10 sm:mt-14 px-4 sm:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">
            The latest.{" "}
            <span className="text-gray-500 font-normal">
              Take a look at what&apos;s now, right now.
            </span>
          </h2>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 mt-6 pb-4 scrollbar-none">
            <img
              src={img("big_iphone.svg")}
              alt="Big iPhone"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("healty_leap.svg")}
              alt="Healthy iPhone"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("lovable.svg")}
              alt="Lovable iPhone"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
          </div>
        </div>

        {/* Holidays Section */}
        <div className="max-w-[1280px] mx-auto mt-10 sm:mt-14 px-4 sm:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">
            The holidays are here.{" "}
            <span className="text-gray-500 font-normal">
              And so is the best way to shop.
            </span>
          </h2>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 mt-6 pb-4 scrollbar-none">
            <img
              src={img("apple_gift_card.svg")}
              alt="Apple Gift Card"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("give_now.svg")}
              alt="Give Wow"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("apple_show.svg")}
              alt="Apple Show"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
          </div>
        </div>

        {/* Difference Section */}
        <div className="max-w-[1280px] mx-auto mt-10 sm:mt-14 px-4 sm:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">
            The Apple Store difference.{" "}
            <span className="text-gray-500 font-normal">
              Even more reasons to shop with us.
            </span>
          </h2>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 mt-6 pb-4 scrollbar-none">
            <img
              src={img("enjoy.svg")}
              alt="Enjoy"
              className="max-w-[260px] sm:max-w-[300px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("free_extend.svg")}
              alt="Free Extend"
              className="max-w-[260px] sm:max-w-[300px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("trade.svg")}
              alt="Trade"
              className="max-w-[260px] sm:max-w-[300px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("pay.svg")}
              alt="Pay"
              className="max-w-[260px] sm:max-w-[300px] h-auto flex-shrink-0 rounded-2xl"
            />
          </div>
        </div>

        {/* Experience Section */}
        <div className="max-w-[1280px] mx-auto mt-10 sm:mt-14 px-4 sm:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">
            The Apple experience.{" "}
            <span className="text-gray-500 font-normal">
              Do even more with Apple products and services.
            </span>
          </h2>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 mt-6 pb-4 scrollbar-none">
            <img
              src={img("new_apple.svg")}
              alt="New Apple"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("six_apple.svg")}
              alt="Six Apple"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("we_got.svg")}
              alt="We Got"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
          </div>
        </div>

        {/* Special Stores Section */}
        <div className="max-w-[1280px] mx-auto mt-10 sm:mt-14 px-4 sm:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black">
            Special stores.{" "}
            <span className="text-gray-500 font-normal">
              Exclusive savings for businesses, schools, and more.
            </span>
          </h2>
          <div className="flex overflow-x-auto gap-4 sm:gap-6 mt-6 pb-4 scrollbar-none">
            <img
              src={img("save_mac.svg")}
              alt="Save Mac"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("from_enterpise.svg")}
              alt="From Enterprise"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
            <img
              src={img("special_pricing.svg")}
              alt="Special Pricing"
              className="max-w-[300px] sm:max-w-[360px] h-auto flex-shrink-0 rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
