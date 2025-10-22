import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../lib/api";

const NavigationBar = () => {
  const img = (name) => `${API_BASE_URL}/public/${name}`;

  return (
    <div className="bg-[#333333] text-gray-100 font-roboto w-full">
      <div className="px-8 sm:px-[6vw] md:px-[10vw] lg:px-[12vw] flex items-center justify-around h-[44px]">
        <nav className="hidden md:flex space-x-8">
          <Link to={"/"}>
            <img src={img("logo.svg")} alt="Logo" className="h-6" />
          </Link>
          <Link to="/store" className="hover:text-gray-300 cursor-pointer">
            Store
          </Link>
          <Link to="#" className="hover:text-gray-300 cursor-pointer">
            Mac
          </Link>
          <Link to="#" className="hover:text-gray-300 cursor-pointer">
            iPad
          </Link>
          <Link to="/iphone" className="hover:text-gray-300 cursor-pointer">
            iPhone
          </Link>
          <Link to="#" className="hover:text-gray-300 cursor-pointer">
            Watch
          </Link>
          <Link to="#" className="hover:text-gray-300 cursor-pointer">
            AirPods
          </Link>
          <Link to="/tv" className="hover:text-gray-300 cursor-pointer">
            TV & Home
          </Link>
          <Link to="#" className="cursor-pointer hover:text-gray-300">
            Only on Apple
          </Link>
          <Link
            to="/accessories"
            className="hover:text-gray-300 cursor-pointer"
          >
            Accessories
          </Link>
          <Link to="/support" className="hover:text-gray-300 cursor-pointer">
            Support
          </Link>
          <img
            src={img("search.svg")}
            alt="Search"
            className="h-6 cursor-pointer"
          />
          <img
            src={img("basket.svg")}
            alt="Basket"
            className="h-6 cursor-pointer"
          />
        </nav>
      </div>

      <div className="md:hidden flex flex-col px-4 mt-4">
        <div className="flex items-center justify-center mb-4">
          <img src={img("logo.svg")} alt="Logo" className="h-6" />
        </div>
        <div className="flex flex-col space-y-4">
          <a href="#" className="hover:text-gray-300">
            Store
          </a>
          <a href="#" className="hover:text-gray-300">
            Mac
          </a>
          <a href="#" className="hover:text-gray-300">
            iPad
          </a>
          <a href="#" className="hover:text-gray-300">
            iPhone
          </a>
          <a href="#" className="hover:text-gray-300">
            Watch
          </a>
          <a href="#" className="hover:text-gray-300">
            AirPods
          </a>
          <a href="#" className="hover:text-gray-300">
            TV & Home
          </a>
          <a href="#" className="hover:text-gray-300">
            Only on Apple
          </a>
          <a href="#" className="hover:text-gray-300">
            Accessories
          </a>
          <a href="#" className="hover:text-gray-300">
            Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;
