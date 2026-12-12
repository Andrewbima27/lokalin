import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Store, ShoppingCart, Menu, X, Search } from "lucide-react";
import { useApp } from "../../context/useApp";

export default function BuyerNavbar() {
  const {cartCount} = useApp();
  const [open,setOpen] = useState(false);
  const navigate = useNavigate();
  const item = ({isActive}) => "flex min-h-11 items-center text-sm font-bold " +
    (isActive ? "underline underline-offset-8 decoration-2 text-primary" : "hover:text-primary");
  const links = <>
    <NavLink className={item} to="/">Beranda</NavLink>
    <NavLink className={item} to="/jelajahi">Jelajahi</NavLink>
    <NavLink className={item} to="/pesanan">Pesanan</NavLink>
  </>;
  const search = <form role="search" className="flex min-h-11 items-center gap-2 rounded-[10px] bg-cream px-3 focus-within:outline-2 focus-within:outline-primary"
    onSubmit={event=>{
      event.preventDefault();
      const q = new FormData(event.currentTarget).get("q").trim();
      navigate("/jelajahi?q="+encodeURIComponent(q));
      event.currentTarget.reset();
      setOpen(false);
    }}>
    <Search size={18} aria-hidden="true"/>
    <input type="search" name="q" aria-label="Cari produk atau toko" placeholder="Cari produk atau toko" className="min-w-0 flex-1 py-2 text-sm placeholder:text-ink"/>
  </form>;
  return <header className="sticky top-0 z-40 border-b border-line bg-white"
    onKeyDown={e=>{if(e.key==="Escape"){ setOpen(false); document.getElementById("buyer-toggle").focus(); }}}>
    <div className="mx-auto flex min-h-18 max-w-[1200px] items-center gap-2 px-4 sm:px-6 md:gap-6 lg:px-8">
      <Link to="/" onClick={()=>setOpen(false)} className="mr-auto flex items-center gap-2 font-heading text-xl font-bold text-primary">
        <span className="rounded-xl bg-primary p-2 text-white"><Store size={23}/></span> LOKALIN
      </Link>
      <nav className="hidden gap-6 md:flex">{links}</nav>
      <div className="hidden lg:block">{search}</div>
      <Link to="/keranjang" onClick={()=>setOpen(false)} aria-label={"Keranjang belanja, "+cartCount+" produk"}
        className="relative grid size-11 place-items-center rounded-[10px] text-primary hover:bg-soft">
        <ShoppingCart size={23}/>
        {cartCount>0 && <span className="absolute right-0 top-0 min-w-5 rounded-full bg-accent px-1 text-center text-xs font-bold text-ink">{cartCount>99?"99+":cartCount}</span>}
      </Link>
      <Link className="action hidden md:inline-flex" to="/seller/dashboard">Pusat usaha</Link>
      <button id="buyer-toggle" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open}
        onClick={()=>setOpen(!open)} className="grid size-11 place-items-center text-primary md:hidden">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <div className="p-4 md:hidden">{search}
      <nav onClick={()=>setOpen(false)}>{links}<Link className="action w-full" to="/seller/dashboard">Pusat usaha</Link></nav>
    </div>}
  </header>;
}
