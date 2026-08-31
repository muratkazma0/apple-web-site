import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import Hero from "../components/Accessories/Hero";
import Search from "../components/Accessories/Search";
import BrowseStrips from "../components/Accessories/BrowseStrips";
import FeaturedSections from "../components/Accessories/FeaturedSections";
import Skeleton from "../components/Accessories/Skeleton";

export default function AccessoriesPage() {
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
      <Search />
      <BrowseStrips />
      <FeaturedSections />
    </Layout>
  );
}
