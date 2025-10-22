import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import StorePage from "./pages/Store";
import AccessoriesPage from "./pages/Accessories";
import Tv from "./pages/Tv";
import SupportPage from "./pages/Support";
import IphonePage from "./pages/Iphone";
import SpinnerLoading from "./components/Common/SpinnerLoading";

function AppContent() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return <SpinnerLoading />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/store" element={<StorePage />} />
      <Route path="/accessories" element={<AccessoriesPage />} />
      <Route path="/tv" element={<Tv />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/iphone" element={<IphonePage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
