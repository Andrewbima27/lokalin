import { Outlet } from "react-router-dom";
import SellerTopbar from "../components/navigation/SellerTopbar";

export default function SellerLayout() {
  return (
    <div className="min-h-screen bg-[#F7F5EF]">

      <SellerTopbar />

      <main className="mx-auto min-h-[80vh] w-full max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

    </div>
  );
}
