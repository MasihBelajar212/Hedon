"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AxiosError } from "axios";
import api, { RegisterResponse, UserRole } from "../../lib/api";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post<RegisterResponse>("/auth/register", form);
      router.push("/login");
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      setError(axiosErr.response?.data?.message || "Gagal mendaftar, coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  const roles: UserRole[] = ["CUSTOMER", "SELLER"];

  return (
    <main className="min-h-screen bg-hedon-base text-hedon-text flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display italic text-2xl text-hedon-accent">
          Hedon
        </Link>
        <h1 className="font-display text-3xl mt-6 mb-1">Buat akun baru</h1>
        <p className="text-hedon-muted text-sm mb-8">
          Mau belanja atau mau jualan? Pilih dulu perannya.
        </p>

        {/* Role switcher */}
        <div className="flex gap-2 mb-6 bg-hedon-surface p-1 rounded-full border border-hedon-teal/50">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setForm({ ...form, role })}
              className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${
                form.role === role
                  ? "bg-hedon-accent text-hedon-base"
                  : "text-hedon-muted hover:text-hedon-text"
              }`}
            >
              {role === "CUSTOMER" ? "Pembeli" : "Penjual"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-hedon-muted block mb-1">Nama</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-hedon-surface border border-hedon-teal/50 rounded-xl px-4 py-2 outline-none focus:border-hedon-accent transition-colors"
              placeholder="Nama lengkap"
            />
          </div>

          <div>
            <label className="text-sm text-hedon-muted block mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-hedon-surface border border-hedon-teal/50 rounded-xl px-4 py-2 outline-none focus:border-hedon-accent transition-colors"
              placeholder="kamu@email.com"
            />
          </div>

          <div>
            <label className="text-sm text-hedon-muted block mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-hedon-surface border border-hedon-teal/50 rounded-xl px-4 py-2 outline-none focus:border-hedon-accent transition-colors"
              placeholder="Minimal 6 karakter"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-hedon-accent text-hedon-base font-semibold rounded-full py-2.5 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="text-hedon-muted text-sm mt-6 text-center">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-hedon-accent hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
