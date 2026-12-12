import { Outlet } from "react-router-dom";
import BuyerNavbar from "../components/navigation/BuyerNavbar";
import { Footer } from "../components/navigation/SiteNavigation";

export default function BuyerLayout() {
  return (
    <div className="app-frame bg-white">
      <BuyerNavbar />
      <main tabIndex={-1} id="utama" className="shell buyer-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
