import { API_BASE_URL } from "../../lib/api";

export default function StoreContent() {
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  return (
    <div className="font-sans mt-2 -mb-12">
      <div className="flex justify-center items-center px-4">
        <h1 className="text-sm sm:text-base md:text-lg text-center">
          The Apple Shopping Event is coming. From November 25 to 28 get an
          Apple Gift Card when you buy an eligible product.
        </h1>
      </div>

      <div className="w-full bg-gray-100 py-6 mt-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          <div className="flex flex-col items-start lg:ml-16 xl:ml-20">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Store.{" "}
              <span className="text-gray-500">
                The best way to buy <br className="hidden sm:block" /> the
                products you love.
              </span>
            </h1>
          </div>

          <div className="flex flex-col lg:flex-col items-start gap-4 mt-4 lg:mt-0 lg:ml-16 xl:ml-20">
            <div className="flex items-center gap-2">
              <img
                src={img("need_shopping.svg")}
                alt="Need Shopping Help?"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
              <div className="flex flex-col">
                <h1 className="text-sm sm:text-base">Need a Shopping help?</h1>
                <a
                  href="#"
                  className="text-blue-600 hover:underline text-xs sm:text-sm"
                >
                  Ask a Specialist
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <img
                src={img("visit_Apple.svg")}
                alt="Visit an Apple Store"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
              <div className="flex flex-col">
                <h1 className="text-sm sm:text-base">Visit an Apple Store</h1>
                <a
                  href="#"
                  className="text-blue-600 hover:underline text-xs sm:text-sm"
                >
                  Find one near you
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4 sm:gap-6 px-4 sm:px-6 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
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
            <div key={index} className="flex flex-col items-center">
              <img
                src={img(category.src)}
                alt={category.label}
                className="h-8 w-auto sm:h-10 md:h-12"
              />
              <span className="text-xs font-medium mt-1 sm:mt-2 text-center">
                {category.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black lg:ml-4">
            The latest.{" "}
            <span className="text-gray-500">
              Take a look at what&apos;s now, right now.
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <img
              src={img("big_iphone.svg")}
              alt="Big İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("healty_leap.svg")}
              alt="Healty İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("lovable.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black lg:ml-4">
            The holidays are here.{" "}
            <span className="text-gray-500">
              And so is the best way to shop.
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <img
              src={img("apple_gift_card.svg")}
              alt="Big İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("give_now.svg")}
              alt="Healty İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("apple_show.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black lg:ml-4">
            The Apple Store difference.{" "}
            <span className="text-gray-500">
              Even more reasons to shop with us.
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <img
              src={img("enjoy.svg")}
              alt="Big İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("free_extend.svg")}
              alt="Healty İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("trade.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("pay.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black lg:ml-4">
            The Apple experience.{" "}
            <span className="text-gray-500">
              Do even more with Apple products and services.
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <img
              src={img("new_apple.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("six_apple.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("we_got.svg")}
              alt="Healty İphone"
              className="w-full sm:w-auto"
            />
          </div>
        </div>

        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black lg:ml-4">
            Special stores.{" "}
            <span className="text-gray-500">
              Exclusive savings for businesses, scholl, and more.
            </span>
          </h1>
          <div className="flex flex-col sm:flex-row justify-start items-start gap-2 sm:gap-4 mt-4">
            <img
              src={img("save_mac.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("from_enterpise.svg")}
              alt="Lovable İphone"
              className="w-full sm:w-auto"
            />
            <img
              src={img("special_pricing.svg")}
              alt="Healty İphone"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
