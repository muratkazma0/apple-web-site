import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import Navbar from "../Layout/Navbar";
import SecondaryNavbar from "../Common/SecondaryNavbar";
import Footer from "../Layout/Footer";

export default function Layout({ children }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isStorePage = location.pathname === "/store";
  const isTvPage = location.pathname === "/tv";
  const isAccessoriesPage = location.pathname === "/accessories";
  const isSupportPage = location.pathname === "/support";
  const isIphonePage = location.pathname === "/iphone";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {isHomePage && <Navbar />}
      {isStorePage && <SecondaryNavbar />}
      {isTvPage && <SecondaryNavbar />}
      {isAccessoriesPage && <SecondaryNavbar />}
      {isSupportPage && <SecondaryNavbar />}
      {isIphonePage && <SecondaryNavbar />}
      {isTvPage || isAccessoriesPage || isSupportPage || isIphonePage ? (
        children
      ) : (
        <main
          className={
            isHomePage
              ? ""
              : isStorePage
              ? ""
              : "mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8"
          }
        >
          {children}
        </main>
      )}
      <Footer />
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};
