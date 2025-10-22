import Layout from "../components/Layout/Layout";
import SkeletonLoader from "../components/Home/SkeletonLoader";
import ShoppingEvent from "../components/Home/ShoppingEvent";
import Spirited from "../components/Home/Spirited";
import ProductBanner from "../components/Home/ProductBanner";
import PromoTiles from "../components/Home/PromoTiles";
import HomeSlider from "../components/Home/HomeSlider";
import { useEffect, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <Layout>
      <ShoppingEvent />
      <Spirited />
      <ProductBanner />
      <PromoTiles />
      <HomeSlider />
    </Layout>
  );
}
