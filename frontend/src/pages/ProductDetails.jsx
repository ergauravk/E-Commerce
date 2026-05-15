import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { getAccessToken } from "../utils/auth";

function ProductDetails() {
    const {id} = useParams();
    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();
    
    useEffect(() => {
        fetch(`${BASE_URL}/api/products/${id}/`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setError(error.message);
                setLoading(false);
            });
    }, [id, BASE_URL]);
    
    if (loading) {
        return <p className="text-gray-300">Loading product details...</p>;
    }

    if (error) {
        return <p className="text-red-500">Error: {error}</p>;
    }

    if (!product) {
        return <p className="text-gray-300">Product not found.</p>;
    }

    const handleAddToCart = () => {
        if (!getAccessToken()) {
            navigate("/login");
            return;
        }
        addToCart(product.id);
    };

    return (
        <div className="px-6 pb-16 pt-10">
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel rounded-[32px] p-6"
                >
                    <div className="relative overflow-hidden rounded-3xl">
                        <img
                            src={`${BASE_URL}${product.image}`}
                            alt={product.name}
                            className="h-[360px] w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/30 via-transparent to-transparent" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col justify-center gap-6"
                >
                    <div className="flex flex-col gap-2">
                        <span className="badge-berry inline-flex w-fit items-center rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
                            New arrival
                        </span>
                        <h1 className="headline text-4xl font-semibold text-slate-900">{product.name}</h1>
                        <p className="text-lg text-slate-600">{product.description || "No description available."}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-3xl font-semibold text-slate-900">${product.price}</span>
                        <span className="badge-sun rounded-full px-3 py-1 text-xs font-semibold">
                            Limited stock
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={handleAddToCart}
                            className="accent-button rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-orange-200/60"
                        >
                            Add to Cart
                        </button>
                        <a
                            href="/"
                            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:border-slate-300"
                        >
                            Back to Home
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default ProductDetails;