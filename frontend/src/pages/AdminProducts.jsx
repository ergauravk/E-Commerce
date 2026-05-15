import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { authFetch, getAccessToken } from "../utils/auth";

function AdminProducts() {
  const BASE_URL = useMemo(
    () => (import.meta.env.VITE_DJANGO_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, ""),
    []
  );

  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    image: null,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({ category: "", name: "", description: "", price: "", image: null });
  };

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const [pRes, cRes] = await Promise.all([
        authFetch(`${BASE_URL}/api/admin/products/`),
        fetch(`${BASE_URL}/api/categories/`),
      ]);

      if (pRes.status === 403) throw new Error("Admin permission required.");
      if (!pRes.ok) throw new Error("Failed to load products");
      if (!cRes.ok) throw new Error("Failed to load categories");

      const pData = await pRes.json();
      const cData = await cRes.json();
      setProducts(pData);
      setCategories(cData);
    } catch (e) {
      setError(e.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      navigate("/login");
      return;
    }
    loadData();
  }, [BASE_URL, navigate]);

  const onChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm((f) => ({ ...f, image: files?.[0] ?? null }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const fd = new FormData();
      fd.append("category", form.category);
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price", form.price);
      if (form.image) fd.append("image", form.image);

      const endpoint = editingId
        ? `${BASE_URL}/api/admin/products/${editingId}/`
        : `${BASE_URL}/api/admin/products/`;

      const res = await authFetch(endpoint, {
        method: editingId ? "PATCH" : "POST",
        body: fd,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text.slice(0, 200) || "Save failed");
      }

      const updated = await res.json();
      if (editingId) {
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      } else {
        setProducts((prev) => [updated, ...prev]);
      }
      resetForm();
    } catch (err) {
      setError(err.message || "Failed to save product");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      category: product.category?.id ?? "",
      name: product.name ?? "",
      description: product.description ?? "",
      price: product.price ?? "",
      image: null,
    });
  };

  const handleDelete = async (productId) => {
    setError("");
    try {
      const res = await authFetch(`${BASE_URL}/api/admin/products/${productId}/`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text.slice(0, 200) || "Delete failed");
      }
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      if (editingId === productId) resetForm();
    } catch (err) {
      setError(err.message || "Failed to delete product");
    }
  };

  if (loading) return <p className="p-6 text-slate-600">Loading admin data...</p>;

  return (
    <div className="px-6 pb-16 pt-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-4"
        >
          <span className="badge-berry inline-flex w-fit items-center rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
            Admin
          </span>
          <h1 className="headline text-4xl font-semibold md:text-5xl">Product Studio</h1>
          <p className="max-w-2xl text-base text-slate-600">
            Create, edit, and curate your catalog in one focused workspace.
          </p>
        </motion.div>

        {error && <p className="mb-6 rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700">{error}</p>}

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <section className="glass-panel rounded-[32px] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                {editingId ? "Edit product" : "Create product"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  Reset
                </button>
              )}
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={onChange}
                  required
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={onChange}
                  rows={4}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Price</label>
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={onChange}
                  required
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Image</label>
                <input name="image" type="file" accept="image/*" onChange={onChange} />
              </div>

              <button
                type="submit"
                className="accent-button rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-orange-200/60"
              >
                {editingId ? "Save changes" : "Create product"}
              </button>
            </form>
          </section>

          <section className="glass-panel rounded-[32px] p-6">
            <h2 className="mb-6 text-xl font-semibold text-slate-900">Catalog</h2>
            <div className="space-y-4">
              {products.length === 0 ? (
                <p className="text-slate-600">No products yet.</p>
              ) : (
                products.map((p) => (
                  <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-slate-900">{p.name}</p>
                      <p className="text-sm text-slate-600">${p.price}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {p.image ? (
                        <img src={`${BASE_URL}${p.image}`} alt={p.name} className="h-12 w-12 rounded-2xl object-cover" />
                      ) : (
                        <span className="badge-sky rounded-full px-3 py-1 text-xs font-semibold">No image</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleEdit(p)}
                        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;

