import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleHelp, ChevronRight, Search, ShoppingBag, Store, Package, Receipt, ClipboardList } from "lucide-react";
import Dialog from "../ui/Dialog";

const buyerSteps = [
  [Search, "Pilih produk", "Cari nama barang atau pilih kategori. Buka produk untuk melihat harga dan stok.", "/jelajahi"],
  [ShoppingBag, "Periksa keranjang", "Atur jumlah barang. Jika belanja di beberapa toko, bayar satu toko dulu, lalu kembali ke keranjang.", "/keranjang"],
  [Store, "Ambil di toko", "Setelah simulasi pembayaran, buka Pesanan. Tunggu status “Siap diambil” lalu tunjukkan nomor pesanan ke penjual.", "/pesanan"],
];

const sellerSteps = [
  [Package, "Siapkan produk", "Pilih toko yang kamu kelola. Tambahkan nama, harga, dan stok atau edit produk yang sudah ada.", "/seller/produk"],
  [ClipboardList, "Layani pesanan online", "Terima pesanan, siapkan barang, lalu tandai siap diambil. Selesaikan setelah barang diserahkan.", "/seller/pesanan"],
  [Receipt, "Catat pembelian di toko", "Gunakan Kasir hanya untuk pembelian langsung. Pesanan online sudah otomatis tercatat di laporan.", "/seller/kasir"],
];

export default function Guide({ seller = false, label, className = "" }) {
  const [open, setOpen] = useState(false);
  const title = seller ? "Panduan penjual" : "Cara belanja";
  return (
    <>
      <button className={"guide-trigger " + className} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <CircleHelp size={18} aria-hidden="true"/>{label || title}
      </button>
      {open && <Dialog title={title} onDismiss={() => setOpen(false)}>
        {(seller ? sellerSteps : buyerSteps).map(([Icon, heading, description, to], index) =>
          <Link key={to} to={to} onClick={() => setOpen(false)} className="guide-item">
            <Icon size={21} aria-hidden="true"/>
            <div>
              <strong>{!seller && index+1+". "}{heading}</strong>
              <p>{description}</p>
            </div>
            <ChevronRight size={18} aria-hidden="true"/>
          </Link>
        )}
        <p className="demo-note">Ini versi demo. Tidak ada uang yang ditagih. Data tersimpan di browser ini.</p>
      </Dialog>}
    </>
  );
}
