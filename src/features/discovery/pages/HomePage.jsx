import { useLayoutEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight, Grid2X2, MapPin, Utensils, Shirt, ShoppingBag,
  Flower2, Shapes, Lamp, X, SearchX
} from "lucide-react";
import { useApp } from "../../../context/useApp";
import ProductCard from "../../../components/cards/ProductCard";
import StoreCard from "../../../components/cards/StoreCard";
import Guide from "../../../components/navigation/Guide";

const icons = {
  Semua: Grid2X2, Makanan: Utensils, Pakaian: Shirt, Aksesori: ShoppingBag,
  Dekorasi: Lamp, Kerajinan: Flower2,
};

function Hero() {
  return (
    <section className="hero">
      <picture className="contents">
        <source media="(max-width:767px)" srcSet="/demo/hero-mobile.webp" />
        <img src="/demo/hero.webp" width="2172" height="724" fetchPriority="high"
          alt="Keramik, keripik pisang, kain batik, dan tas anyaman" />
      </picture>
      <div className="hero-copy">
        <p className="flex items-center gap-1.5 text-sm font-bold"><MapPin size={17} />Bekasi, Jawa Barat</p>
        <h1>Dari tangan lokal,<br/><em>untukmu.</em></h1>
        <p className="hero-description">Pilih produk dari UMKM Bekasi, pesan di sini, lalu ambil langsung di toko.</p>
        <div className="hero-actions">
          <Link to="/jelajahi" className="action">Jelajahi produk <ArrowRight size={18}/></Link>
          <Guide/>
        </div>
      </div>
    </section>
  );
}

const featured = ["product-001","product-004","product-005","product-003"];
function rank(product) {
  const index = featured.indexOf(product.id);
  return index < 0 ? featured.length : index;
}

export default function HomePage({ explore = false }) {
  const [params, setParams] = useSearchParams();
  const search = params.get("q")?.trim() || "";
  const category = params.get("kategori") || "";
  const { products, storesWithProductCount: stores, addToCart } = useApp();
  const shopsById = new Map(stores.map(s => [s.id, s]));
  const matches = (...parts) => parts.join(" ").toLowerCase().includes(search.toLowerCase());
  const results = products.filter(p => {
    const store = shopsById.get(p.storeId);
    return (!category || p.category === category) &&
      matches(p.name, p.category, store?.name, store?.categories, store?.location);
  });
  if (!explore) results.sort((a,b) => rank(a)-rank(b));
  const shops = stores.filter(s => matches(s.name,s.description,s.categories,s.location) &&
    (!category || results.some(p => p.storeId === s.id)));
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
  const filtering = search || category;
  const Title = explore ? "h1" : "h2";
  const filters = useRef(null);
  useLayoutEffect(() => {
    const row = filters.current;
    const active = row.querySelector('[aria-pressed="true"]');
    if (active && row.scrollWidth > row.clientWidth) {
      row.scrollLeft += active.getBoundingClientRect().left - row.getBoundingClientRect().left -
        (row.clientWidth - active.offsetWidth) / 2;
    }
  }, [category, explore]);

  function filter(value) {
    const next = new URLSearchParams(params);
    if (value) next.set("kategori",value);
    else next.delete("kategori");
    setParams(next, {replace:true});
  }

  return (
    <>
      {!explore && <Hero/>}
      <section className={explore ? "catalog" : "catalog home-catalog"}>
        <div className="row">
          <Title className="section-title">{search ? "Hasil pencarian" : explore ? "Jelajahi produk" : "Produk pilihan"}</Title>
          {explore && !search && !category && <Guide/>}
          {explore && !search && category && <button className="textlink min-h-11 text-sm" onClick={()=>filter("")}>Semua kategori <X size={16}/></button>}
          {!explore && <Link className="textlink min-h-11 text-sm" to={"/jelajahi?"+params}>Lihat semua <ArrowRight size={17}/></Link>}
          {search && <button onClick={() => setParams({})} className="textlink text-sm">Hapus pencarian <X size={16}/></button>}
        </div>
        {explore && !search && <p className="mt-2">Pilih produk untuk melihat detailnya. Pesanan diambil langsung di toko.</p>}
        <div ref={filters} className="categories" role="group" aria-label="Kategori produk">
          {["", ...categories].map(c => {
            const Icon = Object.hasOwn(icons, c || "Semua") ? icons[c || "Semua"] : Shapes;
            return <button key={c} aria-pressed={category === c} onClick={() => filter(c)}>
              <Icon size={17} aria-hidden="true"/>{c || "Semua"}
            </button>;
          })}
        </div>
        <div role="status" className={search ? "mb-5" : "sr-only"}>
          {filtering && (results.length + shops.length > 0
            ? [results.length && results.length + " produk", shops.length && shops.length + " toko"].filter(Boolean).join(" dan ") +
              (search ? " untuk “" + search + "”" : " ditemukan.")
            : "Tidak ada hasil.")}
        </div>
        {!results.length && !shops.length && <div className="space-y-4 py-12 text-center">
          <SearchX className="mx-auto text-primary" size={36}/>
          <h2 className="section-title">Coba kata kunci lain</h2>
          <button className="action" onClick={()=>setParams({})}>Tampilkan semua produk</button>
        </div>}
        {!!results.length && <div className="product-grid">
          {results.slice(0, explore || filtering ? results.length : 4).map(p => {
            const store = shopsById.get(p.storeId);
            return <ProductCard key={p.id} product={{...p, storeName:store?.name}}
              onAddToCart={store?.isOpen ? () => addToCart(p.id) : undefined}/>;
          })}
        </div>}
      </section>
      {!!shops.length && <section className="store-section">
        <h2 className="section-title">{filtering ? "Toko yang sesuai" : "Kenali usaha di Bekasi"}</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shops.map(s => <StoreCard key={s.id} store={s}/>)}
        </div>
      </section>}
    </>
  );
}
