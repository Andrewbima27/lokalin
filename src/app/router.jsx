import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import BuyerLayout from "../layouts/BuyerLayout";
import SellerLayout from "../layouts/SellerLayout";
import HomePage from "../features/discovery/pages/HomePage";
import { Details, Basket, Payment, Orders } from "../features/Buyer";
import Seller from "../features/Seller";
import SellerAccess from "../features/SellerAccess";
import DesignSystem from "../features/DesignSystem";

function ScrollReset() {
  const {pathname, search}=useLocation();
  const keyword = new URLSearchParams(search).get("q");
  useEffect(()=>{
    const main = document.querySelector("main");
    const heading = main?.querySelector("h1")?.innerText;
    document.title = heading ? heading.replaceAll("\n", " ") + " | Lokalin" : "Lokalin";
    main?.focus({ preventScroll: true });
    window.scrollTo(0,0);
  },[pathname,keyword]);
  return null;
}

export default function AppRouter() {
  return <BrowserRouter>
    <ScrollReset/>
    <Routes>
      <Route path="/design-system" element={<DesignSystem/>}/>
      <Route element={<BuyerLayout/>}>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/jelajahi" element={<HomePage explore/>}/>
        <Route path="/toko/:id" element={<Details store/>}/>
        <Route path="/produk/:id" element={<Details/>}/>
        <Route path="/keranjang" element={<Basket/>}/>
        <Route path="/checkout" element={<Basket checkout/>}/>
        <Route path="/pembayaran/:id" element={<Payment/>}/>
        <Route path="/pesanan/:id?" element={<Orders/>}/>
      </Route>
      <Route path="/seller/masuk" element={<SellerAccess key="login"/>}/>
      <Route path="/seller/daftar" element={<SellerAccess key="register" register/>}/>
      <Route path="/seller" element={<SellerLayout/>}>
        <Route index element={<Navigate to="dashboard" replace/>}/>
        {["dashboard","produk","produk/tambah","produk/:id/edit","pesanan","kasir","transaksi","laporan"].map(path=>
          <Route key={path} path={path} element={<Seller page={path}/>}/>)}
      </Route>
      <Route path="*" element={<main className="p-10 text-center"><h1 className="page-title">Halaman tidak ditemukan</h1><Link to="/" className="textlink mt-5">Kembali ke beranda</Link></main>}/>
    </Routes>
  </BrowserRouter>;
}
