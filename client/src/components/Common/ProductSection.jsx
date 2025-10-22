import { useEffect, useState } from "react";
import { apiGet, API_BASE_URL } from "../../lib/api";

export default function ProductSection() {
  const [products, setProducts] = useState([]);
  const [state, setState] = useState({ loading: true, error: null });

  useEffect(() => {
    let mounted = true;
    apiGet("/api/products?tags=iphone")
      .then((data) => {
        if (!mounted) return;
        setProducts(Array.isArray(data) ? data : []);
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
      <section className="py-16 bg-white">
        <div className="flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
        </div>
      </section>
    );
  }

  if (state.error || !products.length) {
    return (
      <section className="py-16 bg-white">
        <div className="text-center text-sm text-red-600">
          {state.error || "No iPhone products found."}
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            iPhone
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The most advanced iPhone ever. With a titanium design, A17 Pro chip,
            and the most advanced camera system ever on iPhone.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => {
            const imageUrl = `${API_BASE_URL}/public/${product.imageFileName}`;

            return (
              <div key={product._id} className="group cursor-pointer">
                <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-4 group-hover:scale-105 transition-transform duration-300">
                  <div className="h-full flex items-center justify-center p-4">
                    <img
                      src={imageUrl}
                      alt={product.title}
                      className="max-h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {product.title}
                  </h3>
                  {product.subtitle && (
                    <p className="text-sm text-gray-600 mb-2">
                      {product.subtitle}
                    </p>
                  )}
                  <p className="text-2xl font-bold text-gray-900 mb-3">
                    From ${product.price}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors">
                      Buy
                    </button>
                    <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
                      Learn more
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-lg">
            Compare all iPhone models →
          </button>
        </div>
      </div>
    </section>
  );
}
