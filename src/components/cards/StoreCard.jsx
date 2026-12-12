
import { Link } from "react-router-dom";
import {
  Store as StoreIcon,
  MapPin,
  Package,
  Star,
  ArrowUpRight,
} from "lucide-react";

export default function StoreCard({ store, className = "" }) {
  if (!store) return null;

  const categories = Array.isArray(store.categories)
    ? store.categories.filter(Boolean)
    : store.category
      ? [store.category]
      : [];

  const storeUrl = store.id
    ? `/toko/${encodeURIComponent(store.id)}`
    : "/jelajahi";

  const storeName = store.name || "Nama UMKM";

  const hasRating =
    typeof store.rating === "number" &&
    Number.isFinite(store.rating);

  const hasProductCount =
    store.productCount !== undefined &&
    store.productCount !== null;

  const imageLinkLabel = `Lihat toko ${storeName}${
    typeof store.isOpen === "boolean"
      ? `, status ${store.isOpen ? "buka" : "tutup"}`
      : ""
  }`;

  return (
    <article className={`
      overflow-hidden rounded-2xl
      border border-[#E5EBE6] bg-white
      transition-colors duration-200
      hover:border-[#246B4B]/40
      ${className}
    `}>

      {/* STORE IMAGE */}
      <Link
        to={storeUrl}
        aria-label={!store.image ? imageLinkLabel : undefined}
        className="
          relative block aspect-[16/10]
          overflow-hidden bg-[#E8F4EB]
          cursor-pointer
          transition-opacity duration-150
          hover:opacity-95
          active:opacity-85
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-inset
          focus-visible:ring-[#246B4B]
        "
      >
        {store.image ? (
          <img
            src={store.image}
            alt={store.imageAlt || `Foto toko ${storeName}`}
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
            <StoreIcon
              size={42}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        )}

        {typeof store.isOpen === "boolean" && (
          <span className={`
            absolute right-3 top-3 rounded-full
            px-3 py-1 text-xs font-semibold
            ${store.isOpen
              ? "bg-white text-[#246B4B]"
              : "bg-white text-red-600"
            }
          `}>
            {store.isOpen ? "Buka" : "Tutup"}
          </span>
        )}
      </Link>

      {/* STORE INFORMATION */}
      <div className="space-y-3 p-4">

        <div className="flex items-start justify-between gap-2">

          <div className="min-w-0">
            <Link
              to={storeUrl}
              className="
                inline-block cursor-pointer rounded-sm
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#246B4B]
                focus-visible:ring-offset-2
              "
            >
              <h3 className="
                font-heading text-base font-bold
                text-[#202A24]
                transition-colors
                hover:text-[#246B4B]
                active:text-[#174B38]
              ">
                {storeName}
              </h3>
            </Link>

            {store.location && (
              <p className="
                mt-1 flex items-center gap-1
                text-xs text-[#68756D]
              ">
                <MapPin
                  size={13}
                  aria-hidden="true"
                  focusable="false"
                />
                <span className="truncate">
                  {store.location}
                </span>
              </p>
            )}
          </div>

          {hasRating && (
            <div className="
              flex shrink-0 items-center gap-1
              text-sm font-semibold text-[#202A24]
            ">
              <Star
                size={15}
                fill="#F5B94C"
                color="#F5B94C"
                aria-hidden="true"
                focusable="false"
              />
              {store.rating.toFixed(1)}
            </div>
          )}

        </div>

        {/* CATEGORIES */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {categories.slice(0, 2).map((category) => (
              <span
                key={category}
                className="
                  rounded-full bg-[#E8F4EB]
                  px-2.5 py-1 text-[11px]
                  font-semibold text-[#246B4B]
                "
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {store.description && (
          <p className="
            line-clamp-2 text-xs
            leading-5 text-[#68756D]
          ">
            {store.description}
          </p>
        )}

        {hasProductCount && (
          <div className="
            flex items-center gap-1.5
            text-xs text-[#68756D]
          ">
            <Package
              size={14}
              aria-hidden="true"
              focusable="false"
            />
            {store.productCount} produk
          </div>
        )}

        <Link
          to={storeUrl}
          className="
            flex min-h-11 items-center justify-center gap-2
            cursor-pointer
            rounded-[10px] border border-[#E5EBE6]
            px-4 py-2.5 text-sm font-semibold
            text-[#246B4B]
            transition-colors duration-150
            hover:bg-[#E8F4EB]
            active:bg-[#DCEDE0]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#246B4B]
            focus-visible:ring-offset-2
          "
        >
          Lihat Toko

          <ArrowUpRight
            size={16}
            aria-hidden="true"
            focusable="false"
          />
        </Link>

      </div>
    </article>
  );
}
