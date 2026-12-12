
import { Outlet } from "react-router-dom";
import BuyerNavbar from "../components/navigation/BuyerNavbar";

export default function BuyerLayout() {
  return (
    <div className="min-h-screen bg-[#F7F5EF]">

      <BuyerNavbar />

      <main className="mx-auto min-h-[70vh] w-full max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-[#E5EBE6] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">

          <p className="text-sm font-bold text-[#246B4B]">
            LOKALIN
          </p>

          <p className="mt-1 text-xs text-[#68756D]">
            Usaha Lokal, Tumbuh Bersama.
          </p>

        </div>
      </footer>

    </div>
  );
}
