import { Outlet } from "react-router-dom";
import SellerTopbar from "../components/navigation/SellerTopbar";

export default function SellerLayout() {
  return (
    <div className="min-h-screen bg-cream">
      <SellerTopbar />
      <main className="shell business py-7 md:py-10">
        <Outlet />
      </main>
    </div>
  );
}
