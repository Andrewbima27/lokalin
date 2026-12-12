import { useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowLeft, Menu, X } from "lucide-react";
import Brand from "./Brand";
import { useApp } from "../../context/useApp";

const pages = [
  ["dashboard", "Ringkasan"], ["pesanan", "Pesanan"], ["produk", "Produk"],
  ["kasir", "Kasir"], ["transaksi", "Transaksi"], ["laporan", "Laporan"],
];

export default function SellerTopbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const { orders, activeStoreId } = useApp();
  const waiting = orders.filter(order => order.storeId === activeStoreId && order.status === "pending").length;
  return (
    <header className="market-header" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }}>
      <div className="shell market-nav business-nav">
        <Brand/>
        <nav aria-label="Pusat usaha" className={open ? "market-links expanded" : "market-links"}>
          {pages.map(([path, label]) => (
            <NavLink to={"/seller/" + path} key={path} onClick={() => setOpen(false)}>
              {label}
              {path === "pesanan" && waiting > 0 &&
                <span className="ml-1 rounded-full bg-accent px-1.5 py-0.5 text-xs text-ink">{waiting}</span>}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="textlink min-h-11 text-sm"><ArrowLeft size={16}/>Marketplace</Link>
        <button ref={toggle} className="menu-toggle" aria-expanded={open}
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"} onClick={()=>setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
