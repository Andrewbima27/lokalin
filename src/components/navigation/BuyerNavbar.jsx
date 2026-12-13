import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, Store } from "lucide-react";
import Brand from "./Brand";
import { MainLinks } from "./SiteNavigation";

export default function BuyerNavbar() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    navigate(query ? "/jelajahi?q=" + encodeURIComponent(query) : "/jelajahi");
  }

  return (
    <header className="market-header">
      <a href="#utama" className="skip">Langsung ke isi halaman</a>
      <div className="shell market-nav">
        <Brand />
        <MainLinks/>
        <form className={pathname==="/" || pathname==="/jelajahi" ? "nav-search" : "nav-search secondary"} role="search" onSubmit={submit}>
          <Search size={18} aria-hidden="true"/>
          <input type="search" name="q" aria-label="Cari produk atau toko" key={pathname + search}
            defaultValue={new URLSearchParams(search).get("q") || ""} placeholder="Cari produk atau toko" />
          <button>Cari</button>
        </form>
        <Link className="action quiet" to="/seller/dashboard"><Store size={18}/>Pusat Penjual</Link>
      </div>
    </header>
  );
}
