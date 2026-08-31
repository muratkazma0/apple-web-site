import { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import Content from "../components/Store/Content";
import Skeleton from "../components/Store/Skeleton";

export default function StorePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) {
    return <Skeleton />;
  }

  return (
    <Layout>
      <Content />
    </Layout>
  );
}
