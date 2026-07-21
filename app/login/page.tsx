"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AxiosError } from "axios";
import api, { LoginResponse } from "../../lib/api";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post<LoginResponse>("/auth/login", form);
      localStorage.setItem("hedon_token", res.data.token);
      localStorage.setItem("hedon_user", JSON.stringify(res.data.user));

      // Arahkan sesuai role
      if (res.data.user.role === "SELLER") {
        router.push("/seller/dashboard");
      } else {
        router.push("/");
      }
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      setError(axiosErr.response?.data?.message || "Gagal login, coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-hedon-base text-hedon-text flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display italic text-2xl text-hedon-accent">
          Hedon
        </Link>
        <h1 className="font-display text-3xl mt-6 mb-1">Selamat datang kembali</h1>
        <p className="text-hedon-muted text-sm mb-8">
          Masuk dulu untuk lanjut belanja atau kelola tokomu.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full bg-hedon-surface border border-hedon-teal/50 rounded-xl px-4 py-2 outline-none focus:border-hedon-accent transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-hedon-accent text-hedon-base font-semibold rounded-full py-2.5 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="text-hedon-muted text-sm mt-6 text-center">
          Belum punya akun?{" "}
          <Link href="/register" className="text-hedon-accent hover:underline">
            Daftar di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
