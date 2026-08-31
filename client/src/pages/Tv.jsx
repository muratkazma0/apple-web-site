import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import Hero from "../components/Tv/Hero";
import Features from "../components/Tv/Features";
import Skeleton from "../components/Tv/Skeleton";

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
    return <Skeleton />;
  }

  return (
    <Layout>
      <Hero />
      <Features />
    </Layout>
  );
};

export default Tv;
