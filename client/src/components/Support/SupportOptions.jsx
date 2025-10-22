import { getImageUrl } from "../../lib/api";

export default function SupportOptions() {
  const options = [
    { icon: "forget_appe_password.svg", text: "Forgot Apple ID or password" },
    { icon: "apple_repair.svg", text: "Apple Repair" },
    { icon: "billing.svg", text: "Billing and subscriptions" },
  ];

  return (
    <div className="mt-12 sm:mt-16 lg:mt-18 px-4 sm:px-6 text-center">
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 lg:gap-24">
        {options.map((option, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img
              src={getImageUrl(option.icon)}
              alt="Support Option"
              className="w-10 h-10 sm:w-12 sm:h-12 mb-2"
            />
            <p className="text-xs sm:text-sm font-medium text-blue-600 text-center max-w-32">
              {option.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
