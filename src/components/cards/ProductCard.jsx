import { Link, useLocation } from "react-router-dom";
import { Image as ImageIcon, ShoppingBag, Check } from "lucide-react";
import { useApp } from "../../context/useApp";
import StatusBadge from "../ui/StatusBadge";
import { formatCurrency } from "../../utils/currency";

export default function ProductCard({ product, onAddToCart }) {
  const { cart } = useApp();
  const { pathname, search } = useLocation();
  if (!product) return null;
  const added = cart.find(i=>i.productId===product.id)?.quantity;
  const stock = Number(product.stock);
  const known = ["number", "string"].includes(typeof product.stock) &&
    String(product.stock).trim() && Number.isFinite(stock) && stock >= 0;
  const available = known && stock > 0 && product.isAvailable !== false;
  const status = !known ? "unknown" : stock === 0 ? "out-of-stock" : "low-stock";

  return (
    <article className="product-tile">
      <Link to={"/produk/" + product.id} className="product-link" state={{from: pathname+search}}>
        <div className="product-photo">
          {product.image ? (
            <img src={product.image} alt="" loading="lazy" width="504" height="504" decoding="async" />
          ) : <ImageIcon size={34} aria-hidden="true" />}
          {(!available || stock <= 5) && (
            <div className="absolute left-2 top-2 right-2">
              <StatusBadge status={status} label={product.isAvailable === false ? "Tidak tersedia" : undefined} />
            </div>
          )}
        </div>
        <p className="mt-3 text-sm text-muted">{product.storeName || "UMKM Lokal"}</p>
        <h3 className="mt-1 font-body text-[15px] font-bold leading-snug sm:text-lg">{product.name}</h3>
      </Link>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-1 pt-2">
        <strong className="text-base text-primary sm:text-lg">{formatCurrency(product.price)}</strong>
        {added ? <Link to="/keranjang" className="product-add">
          <Check size={16} aria-hidden="true"/>{added} di keranjang
        </Link> : onAddToCart && <button className="product-add" disabled={!available}
          aria-label={"Tambah " + product.name + " ke keranjang"}
          title="Tambah ke keranjang" onClick={() => onAddToCart(product)}>
          <ShoppingBag size={17} aria-hidden="true" />Tambah
        </button>}
      </div>
    </article>
  );
}
