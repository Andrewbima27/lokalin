import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Store,
  LayoutDashboard,
  ClipboardList,
  Package,
  ShoppingBasket,
  ReceiptText,
  ChartColumn,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    label: "Dashboard",
    path: "/seller/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Pesanan",
    path: "/seller/pesanan",
    icon: ClipboardList,
  },
  {
    label: "Produk",
    path: "/seller/produk",
    icon: Package,
  },
  {
    label: "Kasir",
    path: "/seller/kasir",
    icon: ShoppingBasket,
  },
  {
    label: "Transaksi",
    path: "/seller/transaksi",
    icon: ReceiptText,
  },
  {
    label: "Laporan",
    path: "/seller/laporan",
    icon: ChartColumn,
  },
];

export default function SellerTopbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-[#E8F4EB] text-[#246B4B]"
        : "text-[#68756D] hover:bg-[#F7F5EF] hover:text-[#246B4B]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5EBE6] bg-white">

      <div className="mx-auto flex min-h-20 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">

        {/* BRAND */}
        <Link
          to="/seller/dashboard"
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F4EB] text-[#246B4B]">
            <Store size={22} />
          </div>

          <div>
            <h1 className="text-lg font-extrabold text-[#246B4B]">
              LOKALIN
            </h1>

            <p className="text-[10px] text-[#68756D]">
              Pusat Usaha
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkStyle}
              >
                <Icon size={17} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* STORE PROFILE */}
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B94C] text-sm font-bold text-[#202A24]">
            UM
          </div>

          <div className="hidden xl:block">
            <p className="text-xs font-bold text-[#202A24]">
              UMKM Demo
            </p>

            <p className="text-[10px] text-[#68756D]">
              Pemilik Usaha
            </p>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-[#246B4B] hover:bg-[#E8F4EB] lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* MOBILE / TABLET NAVIGATION */}
      {menuOpen && (
        <nav className="border-t border-[#E5EBE6] bg-white p-4 lg:hidden">

          <div className="mb-3 flex items-center gap-2 rounded-xl bg-[#F7F5EF] p-3 sm:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5B94C] text-sm font-bold">
              UM
            </div>

            <div>
              <p className="text-sm font-bold text-[#202A24]">
                UMKM Demo
              </p>
              <p className="text-xs text-[#68756D]">
                Pemilik Usaha
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={linkStyle}
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block rounded-xl border border-[#E5EBE6] px-4 py-3 text-center text-sm font-semibold text-[#246B4B]"
          >
            Kembali ke Marketplace
          </Link>

        </nav>
      )}

    </header>
  );
}
