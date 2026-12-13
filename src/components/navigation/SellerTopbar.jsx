import Brand from "./Brand";
import { MainLinks, StoreMenu } from "./SiteNavigation";

export default function SellerTopbar() {
  return (
    <header className="market-header">
      <a href="#utama" className="skip">Langsung ke isi halaman</a>
      <div className="shell market-nav business-nav">
        <Brand seller/>
        <MainLinks seller/>
        <StoreMenu/>
      </div>
    </header>
  );
}
