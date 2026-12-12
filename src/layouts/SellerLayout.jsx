import { Outlet } from "react-router-dom";
import SellerTopbar from "../components/navigation/SellerTopbar";
import { Footer } from "../components/navigation/SiteNavigation";

export default function SellerLayout() {
  return (
    <div className="app-frame bg-cream">
      <SellerTopbar />
      <main tabIndex={-1} id="utama" className="shell business py-7 md:py-10">
        <Outlet />
      </main>
      <Footer seller/>
    </div>
  );
}
