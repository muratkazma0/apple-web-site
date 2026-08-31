import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import Hero from "../components/Support/Hero";
import Devices from "../components/Support/Devices";
import Options from "../components/Support/Options";
import Search from "../components/Support/Search";
import Features from "../components/Support/Features";
import Content from "../components/Support/Content";
import Skeleton from "../components/Support/Skeleton";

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
    return <Skeleton />;
  }

  return (
    <Layout>
      <div className="relative mt-2 font-sans">
        <Hero />
        <Devices />
        <hr className="mt-22 bg-gray-300 border-0 h-px" />
        <Options />
        <Search />
        <Features />
        <Content />
      </div>
    </Layout>
  );
}
