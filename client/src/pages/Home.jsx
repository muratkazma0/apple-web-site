import Layout from "../components/Layout/Layout";
import Skeleton from "../components/Home/Skeleton";
import ShoppingEvent from "../components/Home/ShoppingEvent";
import Spirited from "../components/Home/Spirited";
import ProductBanner from "../components/Home/ProductBanner";
import PromoTiles from "../components/Home/PromoTiles";
import Slider from "../components/Home/Slider";
import { useEffect, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <Skeleton />;
  }

  return (
    <Layout>
      <ShoppingEvent />
      <Spirited />
      <ProductBanner />
      <PromoTiles />
      <Slider />
    </Layout>
  );
}
