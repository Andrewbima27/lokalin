import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, ChevronRight } from "lucide-react";
import { useApp } from "../../../context/useApp";
import SearchBar from "../../../components/ui/SearchBar";
import ProductCard from "../../../components/cards/ProductCard";
import StoreCard from "../../../components/cards/StoreCard";

export default function HomePage({ explore = false }) {
  const [params,setParams] = useSearchParams();
  const search = params.get("q") || "";
  const [category,setCategory] = useState("");
  const { products, storesWithProductCount: stores, addToCart } = useApp();
  const keyword = search.trim().toLowerCase();
  const matches = (...parts) => parts.join(" ").toLowerCase().includes(keyword);
  const results = products.filter(p=>{
    const store = stores.find(s=>s.id===p.storeId);
    return (!category || p.category===category) &&
      matches(p.name,p.category,store?.name,store?.categories,store?.location);
  });
  const shops = stores.filter(s=>matches(s.name,s.description,s.categories,s.location) &&
    (!category || results.some(p=>p.storeId===s.id)));
  const filtering = keyword || category;
  const bar = <SearchBar value={search} label="Cari produk atau toko" placeholder="Misalnya, sambal"
    onChange={q=>setParams(q?{q}:{},{replace:true})}
    onSubmit={()=>document.getElementById("results").focus()} />;
  return <div className="space-y-7 sm:space-y-10">
    {explore ? <div className="space-y-5">
      <h1 className="page-title">Jelajahi UMKM</h1>
      <div className="max-w-xl">{bar}</div>
    </div> :
    <section className="grid overflow-hidden rounded-3xl bg-soft md:grid-cols-[1.15fr_1fr]">
      <div className="self-center p-5 sm:p-8 lg:p-10">
        <p className="flex items-center gap-2 text-sm font-bold text-primary"><MapPin size={17}/>Bekasi, Jawa Barat</p>
        <h1 className="mt-3 text-[27px] leading-tight font-bold text-ink sm:text-3xl lg:text-[39px] xl:text-[44px]">Temukan produk lokal<br/><span className="text-primary">dari usaha sekitar.</span></h1>
        <div className="mt-5">{bar}</div>
      </div>
      <img className="h-36 w-full object-cover object-[50%_60%] md:h-full md:max-h-96" src="/demo/hero.webp"
        width="1536" height="1024" fetchPriority="high" alt="Keripik pisang, sambal, tas kanvas, dan keramik lokal"/>
    </section>}
    <div id="results" tabIndex={-1} className="space-y-8 outline-none">
      <div className="row mb-4">
        <h2 className="section-title">{filtering ? "Hasil pencarian" : explore ? "Semua produk" : "Produk pilihan"}</h2>
        {!explore && <Link className="textlink min-h-11 text-sm" to={"/jelajahi?"+params}>Lihat semua <ChevronRight size={16}/></Link>}
      </div>
      {explore && <div className="flex flex-wrap gap-2">
        {["",...new Set(products.map(p=>p.category))].map(c=><button key={c} aria-pressed={category===c}
          className={category===c?"action":"action quiet"} onClick={()=>setCategory(c)}>{c || "Semua"}</button>)}
      </div>}
      <p role="status" className={filtering?"text-sm mb-2":"sr-only mb-0"}>{filtering &&
        (results.length+shops.length ? [results.length && results.length+" produk",shops.length && shops.length+" toko"].filter(Boolean).join(" dan ")+" ditemukan." : "Belum ada hasil. Coba nama produk atau toko lain.")}</p>
      {filtering && <button className="textlink" onClick={()=>{setCategory("");setParams({});}}>Hapus filter</button>}
      {!!results.length && <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {results.slice(0,explore || filtering ? results.length : 8).map(p=>
          <ProductCard key={p.id} product={{...p,storeName:stores.find(s=>s.id===p.storeId)?.name}}
            onAddToCart={()=>addToCart(p.id)}/>)}
      </div>}
      {!!shops.length && <section>
        <h2 className="section-title mb-4">{filtering?"Toko yang sesuai":"Kenali usaha di Bekasi"}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{shops.map(s=><StoreCard key={s.id} store={s}/>)}</div>
      </section>}
    </div>
  </div>;
}
