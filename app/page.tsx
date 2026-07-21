import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-hedon-base text-hedon-text">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
        <span className="font-display italic text-2xl tracking-tight text-hedon-accent">
          Hedon
        </span>
        <div className="flex gap-4 text-sm">
          <Link
            href="/login"
            className="px-4 py-2 rounded-full border border-hedon-teal hover:bg-hedon-surface transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-full bg-hedon-accent text-hedon-base font-semibold hover:opacity-90 transition-opacity"
          >
            Daftar
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-hedon-muted text-sm font-medium tracking-widest uppercase mb-4">
            Selamat datang di kesenangan berbelanja
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.1] mb-6">
            Belanja itu{" "}
            <span className="italic text-hedon-accent">seharusnya</span>{" "}
            menyenangkan.
          </h1>
          <p className="text-hedon-muted text-lg mb-8 max-w-md">
            Temukan produk yang kamu suka, ngobrol langsung dengan penjualnya,
            dan nikmati setiap langkah — dari lihat-lihat sampai barang sampai
            di tangan.
          </p>
          <div className="flex gap-4">
            <Link
              href="/register"
              className="px-6 py-3 rounded-full bg-hedon-accent text-hedon-base font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-hedon-accent/30"
            >
              Mulai Belanja
            </Link>
            <Link
              href="/register?role=SELLER"
              className="px-6 py-3 rounded-full border border-hedon-teal hover:bg-hedon-surface transition-colors"
            >
              Jadi Penjual
            </Link>
          </div>
        </div>

        {/* Signature element: kartu "percakapan" yang merepresentasikan chat + transaksi jadi satu momen */}
        <div className="bg-hedon-surface rounded-3xl p-6 border border-hedon-teal/40 shadow-2xl shadow-black/40">
          <div className="flex items-center gap-3 mb-5 pb-5 border-b border-hedon-teal/40">
            <div className="w-10 h-10 rounded-full bg-hedon-teal/30 flex items-center justify-center text-hedon-accent font-display italic">
              S
            </div>
            <div>
              <p className="text-sm font-medium">Toko Kenari</p>
              <p className="text-xs text-hedon-muted">biasanya balas cepat</p>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            <div className="bg-hedon-base rounded-2xl rounded-tl-sm px-4 py-2 text-sm max-w-[80%]">
              Halo kak, stok masih ada gak?
            </div>
            <div className="bg-hedon-accent text-hedon-base rounded-2xl rounded-tr-sm px-4 py-2 text-sm max-w-[80%] ml-auto font-medium">
              Masih ready kak, mau checkout sekarang? 😊
            </div>
          </div>

          <div className="bg-hedon-base rounded-2xl px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-hedon-muted">Total pesanan</p>
              <p className="font-display text-xl text-hedon-accent">
                Rp149.000
              </p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-hedon-teal/30 text-hedon-text border border-hedon-teal/60">
              Menunggu Bayar
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
