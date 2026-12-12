
import { useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  Store,
  Search,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";

import { useApp } from "../../context/AppContext";

export default function BuyerNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  // SHARED CART DATA
  const { cartCount } = useApp();

  const linkStyle = ({ isActive }) =>
    `text-sm font-semibold transition ${
      isActive
        ? "text-[#246B4B]"
        : "text-[#68756D] hover:text-[#246B4B]"
    }`;

  function handleSearch(e) {
    e.preventDefault();

    const search = query.trim();

    navigate(
      search
        ? `/jelajahi?q=${encodeURIComponent(search)}`
        : "/jelajahi"
    );

    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5EBE6] bg-white">

      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-5 px-4 sm:px-6">

        {/* LOGO */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F4EB] text-[#246B4B]">
            <Store size={23} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#246B4B]">
              LOKALIN
            </h1>

            <p className="text-[10px] text-[#68756D]">
              Usaha Lokal, Tumbuh Bersama.
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={linkStyle}>
            Beranda
          </NavLink>

          <NavLink to="/jelajahi" className={linkStyle}>
            Jelajahi
          </NavLink>
        </nav>

        {/* DESKTOP SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-[270px] flex-1 items-center rounded-xl border border-[#E5EBE6] bg-[#F7F5EF] px-3 lg:flex"
        >
          <Search size={18} className="text-[#68756D]" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari produk lokal..."
            className="w-full bg-transparent px-2 py-2.5 text-sm outline-none"
          />
        </form>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-4 md:flex">

          <Link
            to="/keranjang"
            aria-label={`Keranjang belanja, ${cartCount} produk`}
            className="relative text-[#246B4B] transition hover:text-[#174B38]"
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="
                absolute -right-2 -top-2
                flex h-[18px] min-w-[18px]
                items-center justify-center
                rounded-full bg-[#F5B94C]
                px-1 text-[10px] font-bold
                text-[#202A24]
              ">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/seller/dashboard"
            className="rounded-xl bg-[#246B4B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B543A]"
          >
            Mulai Jualan
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-[#246B4B] hover:bg-[#E8F4EB] md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#E5EBE6] bg-white p-4 md:hidden">

          {/* MOBILE SEARCH */}
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center rounded-xl border border-[#E5EBE6] bg-[#F7F5EF] px-3"
          >
            <Search size={18} className="text-[#68756D]" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari produk lokal..."
              className="w-full bg-transparent px-2 py-3 text-sm outline-none"
            />
          </form>

          <nav className="flex flex-col gap-4">

            <NavLink
              to="/"
              end
              className={linkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Beranda
            </NavLink>

            <NavLink
              to="/jelajahi"
              className={linkStyle}
              onClick={() => setMenuOpen(false)}
            >
              Jelajahi
            </NavLink>

            {/* MOBILE CART */}
            <Link
              to="/keranjang"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between text-sm font-semibold text-[#68756D]"
            >
              <span className="flex items-center gap-2">
                <ShoppingCart size={18} />
                Keranjang
              </span>

              {cartCount > 0 && (
                <span className="rounded-full bg-[#F5B94C] px-2.5 py-1 text-xs font-bold text-[#202A24]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/seller/dashboard"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#246B4B] px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Mulai Jualan
            </Link>

          </nav>
        </div>
      )}

    </header>
  );
}
