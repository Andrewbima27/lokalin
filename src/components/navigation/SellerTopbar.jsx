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
        <button className="action quiet" onClick={logout}><LogOut size={18}/>Keluar</button>
      </div>
    </header>
  );
}
