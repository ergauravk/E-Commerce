import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  
  useEffect(() => {
    fetch(`${BASE_URL}/api/products/`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        }
        )
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error("Error fetching data:", error);
            setError(error.message);
            setLoading(false);
        });
    }, []);
    
  if (loading) {
    return <p className="text-gray-300">Loading products...</p>;
  }

    if (error) {
        return <p className="text-red-500">Error: {error}</p>;
    }
    
    return (
        <div className="px-6 pb-16 pt-10">
            <div className="mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 flex flex-col gap-4"
                >
                    <span className="badge-sun inline-flex w-fit items-center rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
                        Curated picks
                    </span>
                    <h1 className="headline text-4xl font-semibold md:text-5xl">
                        Find something you love today.
                    </h1>
                    <p className="max-w-2xl text-base text-slate-600">
                        Hand-selected essentials, fresh drops, and feel-good deals designed for every room.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.length > 0 ? (
                        products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 * index, duration: 0.4 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))
                    ) : (
                        <p className="text-slate-500">No products available.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductList;