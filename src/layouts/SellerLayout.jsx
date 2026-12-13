import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useApp } from "../context/useApp";
import SellerTopbar from "../components/navigation/SellerTopbar";
import { Footer } from "../components/navigation/SiteNavigation";

export default function SellerLayout() {
  const {activeStoreId}=useApp();
  const {pathname,search}=useLocation();
  if(!activeStoreId) return <Navigate replace to="/seller/masuk" state={{from:pathname+search}}/>;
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
