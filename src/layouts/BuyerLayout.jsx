import { Link, Outlet } from "react-router-dom";
import BuyerNavbar from "../components/navigation/BuyerNavbar";
import Brand from "../components/navigation/Brand";

export default function BuyerLayout() {
  return (
    <div className="min-h-screen bg-white">
      <BuyerNavbar />
      <main className="shell buyer-content">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="shell row py-8 text-sm">
          <Brand />
          <p>Usaha lokal, tumbuh bersama.</p>
          <Link className="textlink" to="/seller/dashboard">Pusat usaha</Link>
        </div>
      </footer>
    </div>
  );
}
