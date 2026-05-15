import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { clearTokens, getAccessToken } from "../utils/auth";

function Navbar() {
    const { cartItems } = useCart();
    const navigate = useNavigate();
    const safeItems = Array.isArray(cartItems) ? cartItems : [];
    const cartCount = safeItems.reduce((sum, item) => sum + item.quantity, 0);
    
    const isLoggedIn = !!getAccessToken();

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-white/60"
        >
            <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <Link to="/" className="flex items-center gap-3">
                    <span className="badge-sun rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
                        Atelier
                    </span>
                    <span className="text-2xl font-semibold tracking-tight text-slate-900">
                        Gaurav Cart
                    </span>
                </Link>

                <div className="flex items-center gap-4">
                    {isLoggedIn ? (
                        <button
                            onClick={handleLogout}
                            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="accent-button rounded-full px-4 py-2 text-sm font-semibold shadow-lg shadow-orange-200/60"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>

                <Link
                    to="/cart"
                    className="relative flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300"
                >
                    <span className="uppercase tracking-[0.2em]">Cart</span>
                    {cartCount > 0 && (
                        <span className="badge-berry ml-1 inline-flex min-w-[24px] items-center justify-center rounded-full px-2 py-1 text-xs font-semibold">
                            {cartCount}
                        </span>
                    )}
                </Link>
            </div>
        </motion.nav>
    );
}

export default Navbar;
