import { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import AccessoriesHero from "../components/Accessories/AccessoriesHero";
import AccessoriesSearch from "../components/Accessories/AccessoriesSearch";
import AccessoriesBrowseStrips from "../components/Accessories/AccessoriesBrowseStrips";
import AccessoriesFeaturedSections from "../components/Accessories/AccessoriesFeaturedSections";
import AccessoriesSkeleton from "../components/Accessories/AccessoriesSkeleton";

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
    return <AccessoriesSkeleton />;
  }

  return (
    <Layout>
      <AccessoriesHero />
      <AccessoriesSearch />
      <AccessoriesBrowseStrips />
      <AccessoriesFeaturedSections />
    </Layout>
  );
}
