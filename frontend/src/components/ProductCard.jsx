import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function ProductCard({ product }) {
    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <Link
        to={`/products/${product.id}`}
        className="glass-panel group flex h-full flex-col gap-4 rounded-3xl p-4 transition"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={`${BASE_URL}${product.image}`}
            alt={product.name}
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-slate-900 line-clamp-1">{product.name}</h2>
          <p className="text-sm text-slate-600">Fresh picks, curated daily.</p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-slate-900">${product.price}</span>
            <span className="badge-sky rounded-full px-3 py-1 text-xs font-semibold">
              View
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;