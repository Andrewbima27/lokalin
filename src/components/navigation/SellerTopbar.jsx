import { LogOut } from "lucide-react";
import { useApp } from "../../context/useApp";
import Brand from "./Brand";
import { MainLinks } from "./SiteNavigation";

export default function SellerTopbar() {
  const {logout}=useApp();
  return (
    <header className="market-header">
      <a href="#utama" className="skip">Langsung ke isi halaman</a>
      <div className="shell market-nav business-nav">
        <Brand seller/>
        <MainLinks seller/>
        <button className="action bg-red-50 text-red-800 hover:bg-red-100 focus-visible:outline-red-800" onClick={logout}>
          <LogOut size={18} aria-hidden="true"/>Keluar
        </button>
      </div>
    </header>
  );
}
