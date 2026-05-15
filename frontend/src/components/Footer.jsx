import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-16 border-t border-white/60 bg-white/70 backdrop-blur-xl"
    >
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-6 px-6 py-10">
        <div className="flex flex-col gap-3">
          <span className="badge-berry w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
            Atelier
          </span>
          <p className="text-lg font-semibold text-slate-900">Gaurav Cart</p>
          <p className="max-w-sm text-sm text-slate-600">
            Curated essentials, mood-lifting finds, and a checkout flow that feels effortless.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-slate-600">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Shop</span>
            <a href="/" className="hover:text-slate-900">Products</a>
            <a href="/cart" className="hover:text-slate-900">Cart</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Account</span>
            <a href="/login" className="hover:text-slate-900">Login</a>
            <a href="/register" className="hover:text-slate-900">Register</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
