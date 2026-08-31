import { getImageUrl } from "../../lib/api";

export default function SupportContent() {
  return (
    <div>
      <div className="flex items-center justify-center mt-6 px-4">
        <div className="space-y-2 text-center">
          <h1 className="font-semibold text-xl sm:text-2xl">
            Safe and reliable repairs
          </h1>
          <p className="max-w-4xl text-sm sm:text-base">
            At Apple, every product we make is built to last. We design durable,
            easy-to-use devices with innovative features that customers depend
            on, all while protecting their privacy and data. Customers should
            have access to safe, reliable, and secure repairs with genuine Apple
            parts if they need them.
          </p>
          <p className="mt-4 text-sm sm:text-base">
            Learn more about Apple&apos;s approach to expanding access to safe
            and reliable repairs.
            <span className="text-blue-500"> View (PDF)</span>
          </p>
        </div>
      </div>

      <hr className="mt-26 bg-gray-300 border-0 h-px" />

      <div className="flex items-center justify-center mt-6 mb-20 sm:mb-32 lg:mb-40 px-4">
        <div className="space-y-2 text-center">
          <h1 className="font-semibold text-xl sm:text-2xl">
            Beware of counterfeit parts
          </h1>
          <p className="max-w-4xl text-sm sm:text-base">
            Some counterfeit and third party power adapters and batteries may
            not be designed properly and could result in safety issues. To
            ensure you receive a genuine Apple battery during a battery
            replacement, we recommend visiting an{" "}
            <span className="text-blue-500">Apple Store</span> or{" "}
            <span className="text-blue-500">
              Apple Authorized Service Provider.
            </span>{" "}
            If you need a replacement adapter to charge your Apple device, we
            recommend getting an Apple power adapter.
          </p>
          <p className="mt-4 text-sm sm:text-base">
            Also non-genuine replacement displays may have compromised visual
            quality and may fail to work correctly.
            <span className="text-blue-500"> View (PDF)</span>
          </p>
        </div>
      </div>
      <hr className="mt-26 bg-gray-300 border-0 h-px" />

      <div className="flex flex-col lg:flex-row items-center justify-center mt-8 sm:mt-10 lg:mt-12 lg:-space-x-40 lg:ml-20 px-4">
        <div className="w-full lg:w-1/3 mb-6 lg:mb-0">
          <img
            src={getImageUrl("gift_card.svg")}
            alt="Gift Apple"
            className="max-w-full h-auto"
          />
        </div>
        <div className="w-full lg:w-1/3 space-y-2 text-center lg:text-left lg:ml-4 lg:-mt-12">
          <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-800">
            Be aware of gift card scams
          </h1>
          <a href="" className="text-blue-600">
            Learn more
          </a>
        </div>
      </div>

      <hr className="mt-26 bg-gray-300 border-0 h-px" />

      <div className="flex flex-col items-center mt-8 sm:mt-10 lg:mt-12 px-4">
        <h1 className="text-lg sm:text-xl font-semibold mb-4">
          Apple Service Programs
        </h1>
        <ul className="space-y-2 text-blue-600 text-center max-w-4xl">
          <li className="w-full">
            <a href="#" className="block w-full text-sm sm:text-base">
              Apple Watch Series 6 Service Program for Blank Screen Issue
            </a>
          </li>
          <li className="w-full">
            <a href="#" className="block w-full text-sm sm:text-base">
              iPhone 12 and iPhone 12 Pro Service Program for No Sound Issues
            </a>
          </li>
          <li className="w-full">
            <a href="#" className="block w-full text-sm sm:text-base">
              iPhone 11 Display Module Replacement Program for Touch Issues
            </a>
          </li>
          <li className="w-full">
            <a href="#" className="block w-full text-sm sm:text-base">
              15-inch MacBook Pro Battery Recall Program
            </a>
          </li>
          <li className="w-full">
            <a href="#" className="block w-full text-sm sm:text-base">
              Apple Three-Prong AC Wall Plug Adapter Recall Program
            </a>
          </li>
          <li className="w-full">
            <a
              href="#"
              className="block w-full font-semibold text-sm sm:text-base"
            >
              See all programs
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
