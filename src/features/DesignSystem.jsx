import {
  ArrowRight, ClipboardList, Grid2X2, MapPin, Package,
  Plus, QrCode, Search, ShoppingBag, Store, Utensils, Wallet
} from "lucide-react";
import Brand from "../components/navigation/Brand";
import ProductCard from "../components/cards/ProductCard";
import StoreCard from "../components/cards/StoreCard";
import StatisticCard from "../components/cards/StatisticCard";
import StatusBadge from "../components/ui/StatusBadge";
import { AppContext } from "../context/useApp";
import { products } from "../data/products";
import { stores } from "../data/stores";

const colors = [
  ["primary", "Aksi utama"], ["soft", "Aksi sekunder"], ["accent", "Aksen logo"],
  ["cream", "Latar penjual"], ["ink", "Teks utama"], ["muted", "Teks pendukung"],
  ["line", "Garis pemisah"], ["white", "Latar pembeli"],
];

function Section({number, title, children}) {
  return <section className="flex flex-wrap gap-y-6 border-b border-line py-10">
    <h2 className="flex w-full items-baseline gap-4 text-2xl tracking-tight lg:w-1/4">
      <span className="font-body text-sm font-bold text-primary">{number}</span>{title}
    </h2>
    <div className="w-full min-w-0 space-y-6 lg:w-3/4">{children}</div>
  </section>;
}

function Sample({label, children}) {
  return <div className="flex flex-wrap items-center gap-y-3">
    <p className="w-full text-sm font-bold text-primary sm:w-48">{label}</p>
    <div className="flex min-w-0 flex-wrap items-center gap-3 sm:flex-1">{children}</div>
  </div>;
}

function loadSampleImages(container) {
  container?.querySelectorAll("img").forEach(image => { image.loading = "eager"; });
}

export default function DesignSystem() {
  const theme = getComputedStyle(document.documentElement);
  return <main className="bg-white">
    <div className="shell row py-7">
      <Brand/>
      <p className="text-sm font-bold text-primary">Desktop · 1440 px</p>
    </div>
    <div className="bg-primary text-white">
      <div className="shell row py-12">
        <div>
          <h1 className="text-5xl tracking-[-.045em] sm:text-7xl">Design System</h1>
          <p className="mt-4 text-lg text-soft">Panduan tampilan untuk pembeli dan penjual UMKM Bekasi</p>
        </div>
        <svg className="hidden sm:block" width="134" height="134" viewBox="0 0 40 40" aria-hidden="true">
          <path fill="currentColor" d="M19 19C7 19 2 14 2 2c12 0 17 5 17 17Z M21 19C21 7 26 2 38 2c0 12-5 17-17 17Z M19 21C7 21 2 26 2 38c12 0 17-5 17-17Z"/>
          <circle fill="var(--color-accent)" cx="29.5" cy="29.5" r="8.5"/>
        </svg>
      </div>
    </div>
    <div className="shell">
      <Section number="01" title="Warna">
        <div className="flex flex-wrap gap-x-4 gap-y-6">
          {colors.map(([token, label]) => <div key={token} className="w-[calc(50%-8px)] sm:w-[calc(25%-12px)]">
            <div className="mb-3 h-20 rounded-xl border border-black/5" style={{backgroundColor:'var(--color-'+token+')'}}/>
            <strong>{label}</strong>
            <p className="text-sm text-muted">{theme.getPropertyValue('--color-'+token).trim().toUpperCase().replace(/^#FFF$/, "#FFFFFF")}</p>
          </div>)}
        </div>
      </Section>
      <Section number="02" title="Tipografi">
        <Sample label="Lora · 60 px · 600">
          <p className="font-heading text-4xl leading-[1.06] font-semibold tracking-[-.047em] md:text-[60px]">Dari tangan lokal,<br/><em className="text-primary">untukmu.</em></p>
        </Sample>
        <Sample label="Lora · 36 px · 600"><p className="page-title font-heading">Keranjang belanja</p></Sample>
        <Sample label="Lora · 24 px · 600"><p className="section-title font-heading">Rincian pesanan</p></Sample>
        <Sample label="Lato · 18 px · 700"><strong className="text-lg">Keripik Pisang Cokelat</strong></Sample>
        <Sample label="Lato · 16 px · 400"><p>Tunjukkan nomor pesanan saat mengambil produk di toko.</p></Sample>
        <Sample label="Lato · 14 px · 400"><p className="text-sm text-muted">Bekasi, Jawa Barat</p></Sample>
      </Section>
      <Section number="03" title="Tata letak">
        <Sample label="Lebar konten"><p>1200 px dengan margin kiri dan kanan 120 px pada layar 1440 px.</p></Sample>
        <Sample label="Jarak (px)">
          {[4,8,12,16,20,24,32,48].map(size => <div key={size} className="flex w-14 flex-col items-center gap-2 text-sm">
            <div className="h-6 bg-primary" style={{width:size}}/>{size}
          </div>)}
        </Sample>
        <Sample label="Radius sudut">
          {[[10,"Tombol"],[16,"Panel"],[24,"Foto login"]].map(([r,label]) =>
            <span key={r} style={{borderRadius:r}} className="bg-soft px-5 py-4 text-sm font-bold text-primary">{label} · {r} px</span>)}
        </Sample>
      </Section>
      <Section number="04" title="Ikon">
        <div className="flex flex-wrap justify-between gap-y-5">
          {[[Search,"Cari"],[Store,"Toko"],[ShoppingBag,"Keranjang"],[MapPin,"Lokasi"],[ClipboardList,"Pesanan"],[Package,"Produk"],[QrCode,"QRIS"],[Wallet,"Penjualan"]].map(([Icon,label]) =>
            <div key={label} className="flex w-24 flex-col items-center gap-3 text-sm"><Icon size={24} aria-hidden="true"/>{label}</div>)}
        </div>
      </Section>
      <Section number="05" title="Kontrol">
        <div inert className="space-y-6">
          <Sample label="Tombol">
            <button className="action">Simpan produk</button>
            <button className="action quiet"><Plus size={18}/>Tambah produk</button>
            <button className="textlink mx-2">Lihat semua <ArrowRight size={18}/></button>
            <button className="action" disabled>Bayar</button>
          </Sample>
          <Sample label="Filter kategori">
            <div className="categories !py-0">
              <button aria-pressed="true"><Grid2X2 size={17}/>Semua</button>
              <button aria-pressed="false"><Utensils size={17}/>Makanan</button>
            </div>
          </Sample>
          <Sample label="Formulir produk">
            <label className="min-w-0 basis-60 grow font-bold">Nama produk
              <input className="field mt-2 font-normal" readOnly value={products[0].name}/>
            </label>
            <label className="min-w-0 basis-60 grow font-bold">Kategori
              <select className="field mt-2 font-normal"><option>Makanan</option></select>
            </label>
          </Sample>
          <Sample label="Fokus dan validasi">
            <div className="flex w-full flex-wrap items-start gap-4">
              <label className="min-w-0 basis-60 grow font-bold">Nama pengambil
                <input className="field mt-2 font-normal outline-3 outline-offset-2 outline-primary" readOnly value="Ayu Lestari"/>
              </label>
              <label className="min-w-0 basis-60 grow font-bold">Nomor WhatsApp
                <input className="field mt-2 border-red-700 font-normal" readOnly aria-invalid="true" value="0812"/>
                <span className="mt-1 block text-sm font-normal text-red-800">Masukkan nomor lengkap, misalnya 0812 3456 7890.</span>
              </label>
            </div>
          </Sample>
        </div>
      </Section>
      <Section number="06" title="Status">
        {[["Pesanan","pending","processing","ready","completed","cancelled"],["Pembayaran","unpaid","paid"],["Stok","available","low-stock","out-of-stock"],["Toko","open","closed"]].map(([label,...states]) =>
          <Sample key={label} label={label}>{states.map(status => <StatusBadge key={status} status={status}/>)}</Sample>)}
      </Section>
      <Section number="07" title="Komponen">
        <div inert ref={loadSampleImages} className="flex flex-wrap justify-between gap-8">
          <div className="w-full max-w-[284px]">
            <p className="mb-5 text-sm font-bold text-primary">Kartu produk</p>
            <AppContext.Provider value={{cart:[]}}>
              <ProductCard product={{...products[0],image:"/demo/0.webp",storeName:stores[0].name}} onAddToCart={()=>{}}/>
            </AppContext.Provider>
          </div>
          <div className="min-w-0 basis-96 grow space-y-8 lg:ml-8">
            <div>
              <p className="text-sm font-bold text-primary">Kartu toko</p>
              <StoreCard store={{...stores[0], productCount:products.filter(p=>p.storeId===stores[0].id).length}}/>
            </div>
            <div>
              <p className="mb-5 text-sm font-bold text-primary">Ringkasan penjualan</p>
              <div className="sales-summary flex flex-wrap justify-between gap-5">
                <StatisticCard icon={Wallet} label="Penjualan" value="Rp 180.000"/>
                <StatisticCard icon={ClipboardList} label="Transaksi" value="6"/>
                <StatisticCard icon={Package} label="Produk terjual" value="10"/>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <div className="row py-8"><Brand/><p className="text-sm text-muted">Bekasi, Jawa Barat</p></div>
    </div>
  </main>;
}
