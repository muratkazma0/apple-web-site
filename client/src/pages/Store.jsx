import { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import StoreContent from "../components/Store/StoreContent";
import StoreSkeleton from "../components/Store/StoreSkeleton";

export default function StorePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <StoreSkeleton />;
  }

  return (
    <Layout>
      <StoreContent />
    </Layout>
  );
}
