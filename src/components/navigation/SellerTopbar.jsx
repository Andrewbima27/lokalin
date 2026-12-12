import Brand from "./Brand";
import { MainLinks, RoleSwitch } from "./SiteNavigation";

export default function SellerTopbar() {
  return (
    <header className="market-header">
      <a href="#utama" className="skip">Langsung ke isi halaman</a>
      <div className="shell market-nav business-nav">
        <Brand seller/>
        <MainLinks seller/>
        <RoleSwitch seller/>
      </div>
    </header>
  );
}
