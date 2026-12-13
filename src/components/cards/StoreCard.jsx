import { Link } from "react-router-dom";
import { ChevronRight, Store } from "lucide-react";

export default function StoreCard({ store }) {
  if (!store) return null;
  return (
    <article>
      <Link to={"/toko/" + encodeURIComponent(store.id)} className="store-link">
        {store.image
          ? <img src={store.image} width="68" height="68" loading="lazy" alt="" />
          : <Store aria-hidden="true" />}
        <div className="min-w-0 flex-1">
          <h3 className="font-body text-lg font-bold">{store.name}</h3>
          <p className="mt-1 text-sm text-muted">
            {store.categories?.join(", ") || "Toko lokal"} · {store.productCount} produk · {store.isOpen ? "Buka" : "Tutup"}
          </p>
        </div>
        <ChevronRight size={18} className="text-primary" aria-hidden="true" />
      </Link>
    </article>
  );
}
