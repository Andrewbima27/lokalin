
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import BuyerLayout from "../layouts/BuyerLayout";
import SellerLayout from "../layouts/SellerLayout";
import HomePage from "../features/discovery/pages/HomePage";

function PlaceholderPage({ title, description }) {
  return (
    <section className="rounded-2xl border border-[#E5EBE6] bg-white p-6 shadow-sm sm:p-8">

      <p className="text-xs font-bold uppercase tracking-wider text-[#246B4B]">
        LOKALIN
      </p>

      <h1 className="mt-3 text-2xl font-bold text-[#202A24] sm:text-3xl">
        {title}
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#68756D]">
        {description || "Halaman ini sedang dalam tahap pengembangan."}
      </p>

      <div className="mt-6 inline-flex rounded-xl bg-[#E8F4EB] px-4 py-2 text-sm font-semibold text-[#246B4B]">
        Tahap pengembangan LOKALIN
      </div>

    </section>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5EF] p-6 text-center">

      <h1 className="text-6xl font-extrabold text-[#246B4B]">
        404
      </h1>

      <p className="mt-3 text-lg font-semibold text-[#202A24]">
        Halaman tidak ditemukan
      </p>

      <Link
        to="/"
        className="mt-6 rounded-xl bg-[#246B4B] px-6 py-3 text-sm font-semibold text-white"
      >
        Kembali ke Beranda
      </Link>

    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* BUYER LAYOUT */}
        <Route element={<BuyerLayout />}>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/jelajahi"
            element={<PlaceholderPage title="Jelajahi UMKM" />}
          />

          <Route
            path="/toko/:id"
            element={<PlaceholderPage title="Detail Toko" />}
          />

          <Route
            path="/produk/:id"
            element={<PlaceholderPage title="Detail Produk" />}
          />

          <Route
            path="/keranjang"
            element={<PlaceholderPage title="Keranjang Belanja" />}
          />

          <Route
            path="/checkout"
            element={<PlaceholderPage title="Checkout" />}
          />

          <Route
            path="/pembayaran/:id"
            element={<PlaceholderPage title="Pembayaran" />}
          />

          <Route
            path="/pesanan/:id"
            element={<PlaceholderPage title="Status Pesanan" />}
          />

        </Route>

        {/* SELLER LAYOUT */}
        <Route path="/seller" element={<SellerLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<PlaceholderPage title="Dashboard UMKM" />}
          />

          <Route
            path="pesanan"
            element={<PlaceholderPage title="Pesanan Masuk" />}
          />

          <Route
            path="produk"
            element={<PlaceholderPage title="Manajemen Produk" />}
          />

          <Route
            path="produk/tambah"
            element={<PlaceholderPage title="Tambah Produk" />}
          />

          <Route
            path="kasir"
            element={<PlaceholderPage title="Kasir Digital" />}
          />

          <Route
            path="transaksi"
            element={<PlaceholderPage title="Riwayat Transaksi" />}
          />

          <Route
            path="laporan"
            element={<PlaceholderPage title="Laporan Penjualan" />}
          />

        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}
