import { useRef, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, Store } from "lucide-react";
import { useApp } from "../../context/useApp";
import Brand from "./Brand";

export default function BuyerNavbar() {
  const { cartCount } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const toggle = useRef(null);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  function submit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    navigate(query ? "/jelajahi?q=" + encodeURIComponent(query) : "/jelajahi");
    close();
  }

  return (
    <header className="market-header" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        close();
        toggle.current.focus();
      }
    }}>
      <div className="shell market-nav">
        <Brand onClick={close} />
        <nav aria-label="Marketplace" className={open ? "market-links expanded" : "market-links"}>
          <NavLink onClick={close} to="/">Beranda</NavLink>
          <NavLink onClick={close} to="/jelajahi">Jelajahi</NavLink>
          <NavLink onClick={close} to="/pesanan">Pesanan</NavLink>
          <Link onClick={close} to="/seller/dashboard" className="md:hidden">Pusat usaha</Link>
        </nav>
        <form className="nav-search" role="search" onSubmit={submit}>
          <button aria-label="Cari"><Search size={19} /></button>
          <input type="search" name="q" aria-label="Cari produk atau toko" key={pathname + search}
            defaultValue={new URLSearchParams(search).get("q") || ""} placeholder="Cari produk atau toko" />
        </form>
        <Link className="bag" onClick={close} to="/keranjang" aria-label={`Keranjang belanja, ${cartCount} produk`}>
          <ShoppingBag size={23} />
          {cartCount > 0 && <span>{cartCount > 99 ? "99+" : cartCount}</span>}
        </Link>
        <Link className="seller-entry" to="/seller/dashboard"><Store size={18}/>Pusat usaha</Link>
        <button ref={toggle} className="menu-toggle" onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
