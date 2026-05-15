import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { authFetch, getAccessToken } from "../utils/auth";

function CheckoutPage() {
    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
    const navigate = useNavigate();
    const { clearCart } = useCart();

    const [form, setForm] = useState({
        name: "",
        address: "",
        phone: "",
        payment_method: "COD",

    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = getAccessToken();
        if (!token) {
            navigate("/login");
            return;
        }
        try {
            const response = await authFetch(`${BASE_URL}/api/orders/create`, {
                method: "POST",
                body: JSON.stringify(form)
            });
            const data = await response.json();
            if (response.ok) {
                setMessage("Order placed successfully!");
                clearCart();
                setTimeout(() => {
                    navigate("/");
                }, 2000);
            } else {
                setMessage(data.error || "Failed to place order");
            }
        } catch (error) {
            console.error("Error placing order:", error);
            setMessage("An error occurred while placing your order.");
        }
    };

    return (
        <div className="px-6 pb-16 pt-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-xl glass-panel rounded-[32px] p-8"
            >
                <div className="mb-2 flex items-center gap-3">
                    <span className="badge-sky inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                        Secure
                    </span>
                    <h1 className="headline text-3xl font-semibold text-slate-900">Checkout</h1>
                </div>
                <p className="mb-6 text-sm text-slate-600">Confirm your delivery details and payment method.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    />
                    <textarea
                        name="address"
                        placeholder="Shipping Address"
                        value={form.address}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    />
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    />
                    <select
                        name="payment_method"
                        value={form.payment_method}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    >
                        <option value="COD">Cash on Delivery</option>
                        <option value="Card">Online Payment</option>
                    </select>
                    <button
                        type="submit"
                        disabled={loading}
                        className="accent-button w-full rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-orange-200/60"
                    >
                        {loading ? "Processing..." : "Place Order"}
                    </button>
                    {message && <p className="text-center text-sm text-slate-600">{message}</p>}
                </form>
            </motion.div>
        </div>
    )
}

export default CheckoutPage;