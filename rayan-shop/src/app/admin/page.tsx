"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  Save,
  X,
} from "lucide-react";
import type { Product, Category } from "@/lib/types";
import { CATEGORY_LABELS, CATEGORIES } from "@/lib/types";

const ADMIN_KEY = "rayan-admin-auth";

const emptyProduct: Omit<Product, "id"> = {
  name: "",
  category: "t-shirts",
  price: 0,
  image: "",
  rating: 5,
  bestseller: false,
  featured: false,
  description: "",
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Omit<Product, "id">>(emptyProduct);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(ADMIN_KEY) === "true") {
      setAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const loadProducts = () => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts);
  };

  useEffect(() => {
    if (authenticated) loadProducts();
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "rayan2026" || password === process.env.NEXT_PUBLIC_ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_KEY, "true");
      setAuthenticated(true);
    } else {
      alert("Invalid password");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_KEY);
    setAuthenticated(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, image: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = async () => {
    if (editing) {
      await fetch(`/api/products/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: editing.id }),
      });
      setEditing(null);
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setCreating(false);
    }
    setForm(emptyProduct);
    loadProducts();
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  };

  const startEdit = (product: Product) => {
    setEditing(product);
    setCreating(false);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      rating: product.rating,
      bestseller: product.bestseller,
      featured: product.featured,
      description: product.description,
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]">
        <p className="text-[var(--text-secondary)]">Loading...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md border border-[var(--border)] bg-[var(--bg-card)] p-8"
        >
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-red)]"
          >
            <ArrowLeft size={16} />
            Back to Store
          </Link>
          <h1 className="font-display mb-2 text-3xl tracking-widest">ADMIN</h1>
          <p className="mb-6 text-sm text-[var(--text-secondary)]">
            Rayan Shop Dashboard
          </p>
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4 w-full px-4 py-3"
          />
          <button
            type="submit"
            className="btn-primary w-full py-3 text-sm uppercase tracking-widest"
          >
            Login
          </button>
          <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
            Default password: rayan2026
          </p>
        </form>
      </div>
    );
  }

  const showForm = creating || editing;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="mb-2 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-red)]"
            >
              <ArrowLeft size={16} />
              Store
            </Link>
            <h1 className="font-display text-4xl tracking-widest">ADMIN DASHBOARD</h1>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setCreating(true);
                setEditing(null);
                setForm(emptyProduct);
              }}
              className="btn-primary flex items-center gap-2 px-6 py-3 text-sm uppercase tracking-widest"
            >
              <Plus size={16} />
              Add Product
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="border border-[var(--border)] px-6 py-3 text-sm uppercase tracking-widest hover:border-[var(--accent-red)]"
            >
              Logout
            </button>
          </div>
        </div>

        {showForm && (
          <div className="mb-8 border border-[var(--border)] bg-[var(--bg-card)] p-6 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl tracking-widest">
                {editing ? "EDIT PRODUCT" : "NEW PRODUCT"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setCreating(false);
                  setForm(emptyProduct);
                }}
              >
                <X size={24} />
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as Category })
                  }
                  className="w-full px-4 py-3"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_LABELS[c]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Price (MAD)
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Rating (1-5)
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={form.rating}
                  onChange={(e) =>
                    setForm({ ...form, rating: Number(e.target.value) })
                  }
                  className="w-full px-4 py-3"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-4 py-3"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Image URL
                </label>
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-4 py-3"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Upload Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-sm"
                />
              </div>
              <div className="flex flex-wrap gap-6 md:col-span-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.bestseller}
                    onChange={(e) =>
                      setForm({ ...form, bestseller: e.target.checked })
                    }
                  />
                  <span className="text-sm uppercase tracking-wider">Bestseller</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                  />
                  <span className="text-sm uppercase tracking-wider">Featured</span>
                </label>
              </div>
              {form.image && (
                <div className="relative h-40 w-32 md:col-span-2">
                  <Image
                    src={form.image}
                    alt="Preview"
                    fill
                    className="object-cover"
                    unoptimized={form.image.startsWith("data:")}
                  />
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={saveProduct}
              className="btn-primary mt-6 flex items-center gap-2 px-8 py-3 text-sm uppercase tracking-widest"
            >
              <Save size={16} />
              Save Product
            </button>
          </div>
        )}

        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-[var(--border)] bg-[var(--bg-secondary)]">
              <tr>
                <th className="p-4 uppercase tracking-wider">Image</th>
                <th className="p-4 uppercase tracking-wider">Name</th>
                <th className="p-4 uppercase tracking-wider">Category</th>
                <th className="p-4 uppercase tracking-wider">Price</th>
                <th className="p-4 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                >
                  <td className="p-4">
                    <div className="relative h-14 w-12 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        unoptimized={product.image.startsWith("data:")}
                      />
                    </div>
                  </td>
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4 text-[var(--text-secondary)]">
                    {CATEGORY_LABELS[product.category]}
                  </td>
                  <td className="p-4">{product.price} MAD</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(product)}
                        className="p-2 hover:text-[var(--accent-red)]"
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        className="p-2 hover:text-[var(--accent-red)]"
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
