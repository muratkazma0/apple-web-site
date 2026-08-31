import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  const location = useLocation();
  const fullWidthPages = ["/", "/store", "/tv", "/accessories", "/support", "/iphone"];
  const isFullWidthPage = fullWidthPages.includes(location.pathname);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar />
      {isFullWidthPage ? (
        children
      ) : (
        <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex-1">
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
