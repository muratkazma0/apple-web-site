import { useEffect, useState } from "react";
import { apiGet, API_BASE_URL } from "../../lib/api";

export default function Hero() {
  const [product, setProduct] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });

  useEffect(() => {
    let mounted = true;
    apiGet("/api/products?featured=true")
      .then((data) => {
        if (!mounted) return;
        setProduct(Array.isArray(data) && data.length > 0 ? data[0] : null);
        setState({ loading: false, error: null });
      })
      .catch((err) => {
        if (!mounted) return;
        setState({ loading: false, error: err?.message ?? "Error" });
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (state.loading) {
    return (
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
        </div>
      </section>
    );
  }

  if (state.error || !product) {
    return (
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="text-center text-sm text-red-600">
          {state.error || "Featured product not found."}
        </div>
      </section>
    );
  }

  const imageUrl = `${API_BASE_URL}/public/${product.imageFileName}`;

  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            {product.title}
          </h1>
          {product.subtitle ? (
            <p className="mt-2 text-xl text-gray-700">{product.subtitle}</p>
          ) : null}
          {product.description ? (
            <p className="mt-4 text-base text-gray-600">
              {product.description}
            </p>
          ) : null}

          <div className="mt-6 flex items-center gap-4 justify-center lg:justify-start">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-black text-white px-5 py-2.5 text-sm font-medium hover:bg-gray-900 transition"
            >
              Buy
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium hover:bg-gray-100 transition"
            >
              Learn more
            </a>
          </div>

          {typeof product.price === "number" ? (
            <p className="mt-3 text-sm text-gray-500">From ${product.price}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-center">
          <img
            src={imageUrl}
            alt={product.title}
            className="max-h-[420px] w-auto object-contain"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
