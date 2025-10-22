import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import AppleTvHero from "../components/Tv/AppleTvHero";
import SmartHomeFeatures from "../components/Tv/SmartHomeFeatures";
import TvSkeleton from "../components/Tv/TvSkeleton";

const Tv = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <TvSkeleton />;
  }

  return (
    <Layout>
      <AppleTvHero />
      <SmartHomeFeatures />
    </Layout>
  );
};

export default Tv;
