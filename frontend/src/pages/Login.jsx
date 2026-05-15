import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { saveToken } from "../utils/auth";

function Login() {
    const BASE_URL = (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
    const [form,setForm] = useState({username: "", password: ""});
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();
    
    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${BASE_URL}/api/token/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });
            if (!response.ok) {
                throw new Error("Invalid credentials");
            }
            const data = await response.json();
            saveToken(data);
            setMsg("Login successful! Redirecting...");
            setTimeout(() => navigate("/"), 1000);
        } catch (error) {
            console.error("Login error:", error);
            setMsg("Login failed: " + error.message);
        }
    };

    return (
        <div className="px-6 pb-16 pt-10">
            <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel rounded-[32px] p-8"
                >
                    <span className="badge-berry inline-flex w-fit items-center rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
                        Member access
                    </span>
                    <h1 className="headline mt-6 text-4xl font-semibold">Welcome back</h1>
                    <p className="mt-3 text-slate-600">
                        Sign in to keep your cart, wishlist, and order history ready for your next visit.
                    </p>
                    <div className="mt-8 flex flex-col gap-4 text-sm text-slate-600">
                        <div className="flex items-center gap-3">
                            <span className="badge-sky rounded-full px-3 py-1 text-xs font-semibold">Secure</span>
                            Encrypted checkout and saved preferences.
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="badge-sun rounded-full px-3 py-1 text-xs font-semibold">Fast</span>
                            Speedy reorders in a single click.
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="glass-panel rounded-[32px] p-8"
                >
                    <h2 className="text-2xl font-semibold text-slate-900">Login</h2>
                    <p className="mt-2 text-sm text-slate-600">Use your account credentials to continue.</p>
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="text-sm font-medium text-slate-700" htmlFor="username">Username</label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                                required
                                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-200"
                            />
                        </div>
                        {msg && (
                            <p className={`text-sm ${msg.includes("successful") ? "text-emerald-600" : "text-rose-500"}`}>
                                {msg}
                            </p>
                        )}
                        <button
                            type="submit"
                            className="accent-button w-full rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-orange-200/60"
                        >
                            Login
                        </button>
                    </form>
                    <div className="mt-6 text-sm text-slate-600">
                        Don&apos;t have an account?{" "}
                        <a href="/register" className="font-semibold text-slate-900 hover:underline">
                            Register here.
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default Login;