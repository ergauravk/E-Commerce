import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

function CartPage() {
    const { cartItems,total, removeFromCart, updateQuantity } = useCart();
    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
    console.log("Cart Items:" ,cartItems);
    return (
        <div className="px-6 pb-16 pt-10">
            <div className="mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <h1 className="headline text-4xl font-semibold text-slate-900">Your Cart</h1>
                    <p className="text-slate-600">Review your items and get ready to checkout.</p>
                </motion.div>

                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="glass-panel rounded-3xl p-6">
                        {cartItems.length === 0 ? (
                            <p className="text-lg text-slate-600">Your cart is empty.</p>
                        ) : (
                            <div className="flex flex-col gap-5">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex flex-col gap-4 border-b border-slate-200 pb-5 last:border-b-0">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={`${BASE_URL}${item.product_image}`}
                                                alt={item.product_name}
                                                className="h-20 w-20 rounded-2xl object-cover"
                                            />
                                            <div className="flex-1">
                                                <h2 className="text-lg font-semibold text-slate-900">{item.product_name}</h2>
                                                <p className="text-slate-600">${item.product_price}</p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-sm font-semibold text-rose-500 hover:text-rose-600"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="rounded-full border border-slate-200 px-3 py-1 text-sm"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="text-sm font-semibold text-slate-900">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="rounded-full border border-slate-200 px-3 py-1 text-sm"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        className="glass-panel h-fit rounded-3xl p-6"
                    >
                        <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>
                        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                            <span>Total</span>
                            <span className="badge-berry rounded-full px-3 py-1 text-sm font-semibold">${total.toFixed(2)}</span>
                        </div>
                        <Link
                            to="/checkout"
                            className="accent-button mt-6 block rounded-full px-6 py-3 text-center text-sm font-semibold shadow-lg shadow-orange-200/60"
                        >
                            Proceed to Checkout
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default CartPage;
