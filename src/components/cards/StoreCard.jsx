import { Link } from "react-router-dom";
import { ChevronRight, Store } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";

export default function StoreCard({ store, className = "" }) {
  if (!store) return null;
  return (
    <article className={className}>
      <Link to={store.id ? "/toko/" + encodeURIComponent(store.id) : "/jelajahi"}
        className="flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-3 hover:border-primary">
        {store.image
          ? <img src={store.image} width="80" height="88" loading="lazy" alt="" className="h-22 w-20 rounded-xl object-cover" />
          : <Store aria-hidden="true" />}
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold">{store.name}</h3>
          <p className="mt-1 text-sm text-muted">{store.location}</p>
          <div className="mt-1 flex flex-wrap items-center text-xs">
            {store.categories?.join(", ")} · {store.productCount} produk
            {typeof store.isOpen === "boolean" && <StatusBadge size="sm" status={store.isOpen ? "open" : "closed"} />}
          </div>
        </div>
        <ChevronRight size={18} className="text-primary" aria-hidden="true" />
      </Link>
    </article>
  );
}
