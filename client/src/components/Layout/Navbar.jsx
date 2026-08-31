import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { API_BASE_URL } from "../../lib/api";

const Navbar = ({ variant }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";
  const bgClass =
    variant === "dark" || (isHome && !variant) ? "bg-black" : "bg-[#333333]";

  return (
    <div className={`${bgClass} text-gray-200 font-roboto w-full transition-colors duration-200`}>
      {/* Desktop Navigation */}
      <div className="hidden lg:block max-w-[1024px] mx-auto px-4">
        <div className="flex items-center justify-between h-11">
          <nav className="flex items-center justify-between w-full text-xs font-normal text-gray-300 tracking-tight">
            <Link to="/" className="flex items-center">
              <img
                src={`${API_BASE_URL}/public/logo.svg`}
                alt="Logo"
                className="h-4 w-auto opacity-80 hover:opacity-100 transition-opacity"
              />
            </Link>

            <Link to="/store" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Store
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Mac
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              iPad
            </Link>
            <Link to="/iphone" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              iPhone
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Watch
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              AirPods
            </Link>
            <Link to="/tv" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              TV & Home
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Only on Apple
            </Link>
            <Link to="/accessories" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Accessories
            </Link>
            <Link to="/support" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Support
            </Link>

            <img
              src={`${API_BASE_URL}/public/search.svg`}
              alt="Search"
              className="h-4 w-4 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
            />
            <img
              src={`${API_BASE_URL}/public/basket.svg`}
              alt="Basket"
              className="h-4 w-4 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
            />
          </nav>
        </div>
      </div>

      {/* Tablet Navigation */}
      <div className="hidden md:block lg:hidden px-4 sm:px-6">
        <div className="flex items-center justify-between h-11 text-xs text-gray-300">
          <Link to="/" className="flex-shrink-0 flex items-center">
            <img
              src={`${API_BASE_URL}/public/logo.svg`}
              alt="Logo"
              className="h-4 w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
          </Link>

          <nav className="flex items-center space-x-3 text-xs tracking-tight">
            <Link to="/store" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Store
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Mac
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              iPad
            </Link>
            <Link to="/iphone" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              iPhone
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Watch
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              AirPods
            </Link>
            <Link to="/tv" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              TV & Home
            </Link>
            <Link to="#" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Only on Apple
            </Link>
            <Link to="/accessories" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Accessories
            </Link>
            <Link to="/support" className="cursor-pointer hover:text-white transition-colors whitespace-nowrap">
              Support
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <img
              src={`${API_BASE_URL}/public/search.svg`}
              alt="Search"
              className="h-4 w-4 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
            />
            <img
              src={`${API_BASE_URL}/public/basket.svg`}
              alt="Basket"
              className="h-4 w-4 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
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

        <Link to="/" className="flex-shrink-0 flex items-center">
          <img
            src={`${API_BASE_URL}/public/logo.svg`}
            alt="Logo"
            className="h-4 w-auto"
          />
        </Link>

        <div className="flex items-center space-x-3">
          <img
            src={`${API_BASE_URL}/public/search.svg`}
            alt="Search"
            className="h-4 w-4 cursor-pointer"
          />
          <img
            src={`${API_BASE_URL}/public/basket.svg`}
            alt="Basket"
            className="h-4 w-4 cursor-pointer"
          />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className={`px-4 py-6 space-y-4 ${bgClass} border-t border-gray-800 text-sm`}>
          <Link
            to="/store"
            className="block cursor-pointer hover:text-gray-300"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Store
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

Navbar.propTypes = {
  variant: PropTypes.string,
};

export default Navbar;
