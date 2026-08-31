import { getImageUrl } from "../../lib/api";

export default function SupportDevices() {
  const supportItems = [
    { icon: "iphone_menu.svg", label: "iPhone" },
    { icon: "mac_menu.svg", label: "Mac" },
    { icon: "ipad_menu.svg", label: "iPad" },
    { icon: "watch_menu.svg", label: "Watch" },
    { icon: "airpods_menu.svg", label: "AirPods" },
    { icon: "music_menu.svg", label: "Music" },
    { icon: "apple_tv_menu.svg", label: "TV" },
  ];

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 lg:gap-14 mt-6 sm:mt-8 lg:mt-10 px-4">
      {supportItems.map((item, index) => (
        <div key={index} className="flex flex-col items-center text-center">
          <div className="p-2 sm:p-3 lg:p-4 rounded-full">
            <img
              src={getImageUrl(item.icon)}
              alt={item.label}
              className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16"
            />
          </div>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm font-medium text-gray-700">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
