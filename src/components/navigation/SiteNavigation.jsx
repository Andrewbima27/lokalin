import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { House, ShoppingBag, Store, Compass, Package, ClipboardList, LayoutDashboard,
  Calculator, Menu, ChartColumn, Receipt, ArrowUp, LayoutGrid, ChevronRight, ChevronDown, LogOut } from "lucide-react";
import { useApp } from "../../context/useApp";
import Dialog from "../ui/Dialog";
import Guide from "./Guide";
import Brand from "./Brand";

const buyerLinks = [
  ["/", "Beranda", House], ["/jelajahi", "Jelajahi", Compass],
  ["/keranjang", "Keranjang", ShoppingBag], ["/pesanan", "Pesanan", Package],
];
const sellerLinks = [
  ["/seller/dashboard", "Ringkasan", LayoutDashboard], ["/seller/pesanan", "Pesanan", ClipboardList],
  ["/seller/produk", "Produk", Package], ["/seller/kasir", "Kasir", Calculator],
  ["/seller/transaksi", "Transaksi", Receipt], ["/seller/laporan", "Laporan", ChartColumn],
];

export function StoreMenu() {
  const {activeStoreId,stores,logout}=useApp();
  const shop=stores.find(s=>s.id===activeStoreId);
  const [open,setOpen]=useState(false);
  return <>
    <button className="action quiet min-w-0 max-w-[min(220px,48vw)]" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      <Store size={18} className="shrink-0"/><span className="truncate">{shop.name}</span><ChevronDown size={16} className="shrink-0"/>
    </button>
    {open && <Dialog title={shop.name} onDismiss={()=>setOpen(false)}>
      <Link className="guide-item" to={"/toko/"+shop.id}><Store size={19}/>Lihat etalase sebagai pembeli<ChevronRight/></Link>
      <Link className="guide-item" to="/"><ShoppingBag size={19}/>Kembali belanja<ChevronRight/></Link>
      <button className="guide-item w-full text-red-800" onClick={logout}>
        <LogOut size={19}/>Keluar dari akun
      </button>
    </Dialog>}
  </>;
}

export function MainLinks({ seller = false }) {
  const { cartCount, orders, guestOrders, products } = useApp();
  const { pathname } = useLocation();
  const [more, setMore] = useState(false);
  const waiting = orders.filter(order => order.status === "pending").length;
  const ready = guestOrders.filter(order => order.status === "ready").length;
  const items = seller ? sellerLinks : buyerLinks;
  const extra = sellerLinks.slice(4);
  const counts = { "/keranjang":cartCount, "/seller/pesanan":waiting, "/pesanan":ready };

  return (
    <nav aria-label={seller ? "Menu penjual" : "Menu pembeli"} className="primary-links">
      {items.map(([to, label, Icon]) => (
        <NavLink key={to} to={to} className={to === "/keranjang" ? "cart-link" : ""}>
          <Icon aria-hidden="true"/>{label}
          {!!counts[to] && <span className="nav-count">{counts[to] > 99 ? "99+" : counts[to]}</span>}
        </NavLink>
      ))}
      <button aria-haspopup="dialog" aria-expanded={more} className="more-link" onClick={() => setMore(true)}
        aria-current={extra.some(([to]) => to === pathname) ? "true" : undefined}>
        {seller ? <><Menu aria-hidden="true"/>Lainnya</> : <><LayoutGrid aria-hidden="true"/>Kategori</>}
      </button>
      {more && <Dialog title={seller ? "Menu penjual" : "Pilih kategori"} onDismiss={() => setMore(false)}>
        {seller ? extra.map(([to,label,Icon]) => (
          <Link key={to} to={to} className="guide-item" onClick={() => setMore(false)}>
            <Icon size={20}/>{label}
          </Link>
        )) : ["", ...new Set(products.map(p=>p.category).filter(Boolean))].map(category => (
          <Link key={category} to={category?"/jelajahi?kategori="+encodeURIComponent(category):"/jelajahi"}
            className="row min-h-14 border-t border-line" onClick={() => {setMore(false);window.scrollTo(0,0);}}>
            {category || "Semua produk"}<ChevronRight size={18}/>
          </Link>
        ))}
      </Dialog>}
    </nav>
  );
}

export function Footer({ seller = false }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-sections">
          <div className="footer-brand">
            <Brand seller={seller}/>
            <p>Temukan produk dari Bekasi dan dukung usaha di sekitarmu.</p>
          </div>
          <nav aria-label="Belanja">
            <strong>Untuk pembeli</strong>
            <Link to="/jelajahi">Jelajahi produk</Link>
            <Link to="/keranjang">Keranjang</Link>
            <Link to="/pesanan">Pesanan saya</Link>
          </nav>
          <nav aria-label="Usaha">
            <strong>Untuk penjual</strong>
            <Link to="/seller/dashboard">Ringkasan usaha</Link>
            <Link to="/seller/pesanan">Pesanan masuk</Link>
            <Link to="/seller/kasir">Kasir toko</Link>
          </nav>
          <div className="footer-help">
            <strong>Butuh bantuan?</strong>
            <Guide/>
            <Guide seller/>
          </div>
        </div>
        <div className="row border-t border-line py-4 text-sm">
          <span>Lokalin · Demo UMKM Bekasi</span>
          <button className="textlink min-h-11" onClick={() => {
            document.querySelector("header .brand")?.focus({preventScroll:true});
            window.scrollTo(0,0);
          }}>Kembali ke atas <ArrowUp size={16}/></button>
        </div>
      </div>
    </footer>
  );
}
