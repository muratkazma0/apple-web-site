import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import SupportHero from "../components/Support/SupportHero";
import SupportDevices from "../components/Support/SupportDevices";
import SupportOptions from "../components/Support/SupportOptions";
import SupportSearch from "../components/Support/SupportSearch";
import SupportFeatures from "../components/Support/SupportFeatures";
import SupportContent from "../components/Support/SupportContent";
import SupportSkeleton from "../components/Support/SupportSkeleton";

export default function SupportPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SupportSkeleton />;
  }

  return (
    <Layout>
      <div className="relative mt-2 font-sans">
        <SupportHero />
        <SupportDevices />
        <hr className="mt-22 bg-gray-300 border-0 h-px" />
        <SupportOptions />
        <SupportSearch />
        <SupportFeatures />
        <SupportContent />
      </div>
    </Layout>
  );
}
