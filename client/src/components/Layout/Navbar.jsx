import { useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../lib/api";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="bg-black text-gray-100 font-roboto w-full">
      <div className="hidden lg:block px-8 sm:px-[6vw] md:px-[10vw] lg:px-[12vw]">
        <div className="flex items-center justify-around h-11">
          <nav className="flex space-x-8">
            <Link to={"/"}>
              <img
                src={`${API_BASE_URL}/public/logo.svg`}
                alt="Logo"
                className="h-6"
              />
            </Link>

            <Link to="/store" className="cursor-pointer hover:text-gray-300">
              Store
            </Link>
            <Link
              to="/accessories"
              className="cursor-pointer hover:text-gray-300"
            >
              Accessories
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Mac
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              iPad
            </Link>
            <Link to="/iphone" className="cursor-pointer hover:text-gray-300">
              iPhone
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Watch
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              AirPods
            </Link>
            <Link to="/tv" className="cursor-pointer hover:text-gray-300">
              TV & Home
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Only on Apple
            </Link>
            <Link
              to="/accessories"
              className="cursor-pointer hover:text-gray-300"
            >
              Accessories
            </Link>
            <Link to="/support" className="cursor-pointer hover:text-gray-300">
              Support
            </Link>

            <img
              src={`${API_BASE_URL}/public/search.svg`}
              alt="Search"
              className="h-6 cursor-pointer"
            />
            <img
              src={`${API_BASE_URL}/public/basket.svg`}
              alt="Basket"
              className="h-6 cursor-pointer"
            />
          </nav>
        </div>
      </div>

      <div className="hidden md:block lg:hidden px-4 sm:px-6">
        <div className="flex items-center justify-between h-11">
          <Link to={"/"} className="flex-shrink-0">
            <img
              src={`${API_BASE_URL}/public/logo.svg`}
              alt="Logo"
              className="h-6"
            />
          </Link>

          <nav className="flex items-center space-x-2 text-xs">
            <Link to="/store" className="cursor-pointer hover:text-gray-300">
              Store
            </Link>
            <Link
              to="/accessories"
              className="cursor-pointer hover:text-gray-300"
            >
              Accessories
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Mac
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              iPad
            </Link>
            <Link to="/iphone" className="cursor-pointer hover:text-gray-300">
              iPhone
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Watch
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              AirPods
            </Link>
            <Link to="/tv" className="cursor-pointer hover:text-gray-300">
              TV & Home
            </Link>
            <Link to="#" className="cursor-pointer hover:text-gray-300">
              Only on Apple
            </Link>
            <Link to="/support" className="cursor-pointer hover:text-gray-300">
              Support
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <img
              src={`${API_BASE_URL}/public/search.svg`}
              alt="Search"
              className="h-5 w-5 cursor-pointer"
            />
            <img
              src={`${API_BASE_URL}/public/basket.svg`}
              alt="Basket"
              className="h-5 w-5 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="md:hidden flex items-center justify-between px-4 h-11">
        <button
          className="flex flex-col space-y-1 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`w-5 h-0.5 bg-white transition-transform ${
              isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`w-5 h-0.5 bg-white transition-opacity ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`w-5 h-0.5 bg-white transition-transform ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>

        <Link to={"/"} className="flex-shrink-0">
          <img
            src={`${API_BASE_URL}/public/logo.svg`}
            alt="Logo"
            className="h-6"
          />
        </Link>

        <div className="flex items-center space-x-3">
          <img
            src={`${API_BASE_URL}/public/search.svg`}
            alt="Search"
            className="h-5 w-5 cursor-pointer"
          />
          <img
            src={`${API_BASE_URL}/public/basket.svg`}
            alt="Basket"
            className="h-5 w-5 cursor-pointer"
          />
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-6 space-y-4 bg-black border-t border-gray-800">
          <Link
            to="/store"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Store
          </Link>
          <Link
            to="/accessories"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Accessories
          </Link>
          <Link
            to="#"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Mac
          </Link>
          <Link
            to="#"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            iPad
          </Link>
          <Link
            to="/iphone"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            iPhone
          </Link>
          <Link
            to="#"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Watch
          </Link>
          <Link
            to="#"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            AirPods
          </Link>
          <Link
            to="/tv"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            TV & Home
          </Link>
          <Link
            to="#"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Only on Apple
          </Link>
          <Link
            to="/accessories"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Accessories
          </Link>
          <Link
            to="/support"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
