
import { Link } from "react-router-dom";
import {
  Image as ImageIcon,
  Plus,
} from "lucide-react";

import Button from "../ui/Button";
import StatusBadge from "../ui/StatusBadge";
import { formatCurrency } from "../../utils/currency";

export default function ProductCard({
  product,
  onAddToCart,
}) {
  if (!product) return null;

  const stockValue = product.stock;

  const hasStockValue =
    (typeof stockValue === "number" ||
      typeof stockValue === "string") &&
    String(stockValue).trim() !== "";

  const stock = hasStockValue
    ? Number(stockValue)
    : Number.NaN;

  const hasValidStock =
    Number.isFinite(stock) && stock >= 0;

  const isOutOfStock =
    hasValidStock && stock === 0;

  const isUnavailable =
    product.isAvailable === false;

  const isStockUnknown =
    !hasValidStock && !isUnavailable;

  const canAddToCart =
    hasValidStock &&
    stock > 0 &&
    !isUnavailable;

  const isLowStock =
    canAddToCart && stock <= 5;

  const hasAddAction =
    typeof onAddToCart === "function";

  const buttonLabel = isOutOfStock
    ? "Stok habis"
    : isStockUnknown
      ? "Stok belum diketahui"
      : isUnavailable
        ? "Tidak tersedia"
        : "Tambah";

  return (
    <article className="
      overflow-hidden rounded-2xl flex flex-col
      border border-[#E5EBE6]
      bg-white transition-colors duration-200
      hover:border-[#246B4B]/40
    ">

      <Link
        to={`/produk/${product.id}`}
        aria-label={`Lihat detail ${product.name || "produk"}`}
        className="
          relative block aspect-[4/3]
          overflow-hidden bg-[#E8F4EB]
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-inset
          focus-visible:ring-[#246B4B]
          active:opacity-90
        "
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.name || "Foto produk"}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="
              flex h-full items-center justify-center
              text-[#246B4B]
            "
          >
            <ImageIcon size={40} strokeWidth={1.5} />
          </div>
        )}

        {product.category && (
          <span className="
            absolute left-3 top-3
            rounded-full bg-white/95
            px-3 py-1
            text-xs font-semibold
            text-[#246B4B]
          ">
            {product.category}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">

        <p className="
          truncate text-xs font-medium
          text-[#68756D]
        ">
          {product.storeName || "UMKM Lokal"}
        </p>

        <Link
          to={`/produk/${product.id}`}
          className="
            group block rounded-sm
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#246B4B]
            focus-visible:ring-offset-2
            active:opacity-80
          "
        >
          <h3 className="
            line-clamp-2 min-h-10 wrap-anywhere
            font-body text-sm sm:text-base font-semibold
            text-[#202A24]
            transition-colors
            group-hover:text-[#246B4B]
          ">
            {product.name}
          </h3>
        </Link>

        <div className="
          flex flex-wrap items-center
          justify-between gap-2
        ">

          <p className="
            font-body text-base font-bold
            text-[#246B4B]
          ">
            {formatCurrency(product.price)}
          </p>

          {isLowStock && (
            <StatusBadge
              status="low-stock"
              label="Stok menipis"
              size="md"
            />
          )}

          {isStockUnknown && !hasAddAction && (
            <StatusBadge
              status="unknown"
              label="Stok belum diketahui"
              size="md"
            />
          )}

        </div>

        {hasAddAction && (
          <Button
            size="sm"
            className="mt-auto min-h-11 h-auto w-full py-1"
            aria-label={canAddToCart ? "Tambah " + product.name + " ke keranjang" : undefined}
            disabled={!canAddToCart}
            onClick={() => onAddToCart(product)}
          >
            {canAddToCart && (
              <Plus size={16} aria-hidden="true" />
            )}
            {buttonLabel}
            {canAddToCart && <span className="hidden sm:inline">ke keranjang</span>}
          </Button>
        )}

      </div>
    </article>
  );
}
