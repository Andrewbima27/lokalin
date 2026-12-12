
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Store } from "lucide-react";

import { useApp } from "../../../context/AppContext";
import SearchBar from "../../../components/ui/SearchBar";
import ProductCard from "../../../components/cards/ProductCard";
import StoreCard from "../../../components/cards/StoreCard";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [hasSubmittedSearch, setHasSubmittedSearch] = useState(false);

  const {
    products,
    storesWithProductCount,
    addToCart,
  } = useApp();

  const keyword = search.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return products
      .map((product) => {
        const store = storesWithProductCount.find(
          (item) => item.id === product.storeId
        );

        return {
          ...product,
          storeName: store?.name || "UMKM Lokal",
        };
      })
      .filter((product) => {
        const searchable = [
          product.name,
          product.category,
          product.storeName,
        ].join(" ").toLowerCase();

        return searchable.includes(keyword);
      })
      .slice(0, 8);
  }, [products, storesWithProductCount, keyword]);

  const filteredStores = useMemo(() => {
    return storesWithProductCount
      .filter((store) => {
        const searchable = [
          store.name,
          store.description,
          ...(store.categories || []),
        ].join(" ").toLowerCase();

        return searchable.includes(keyword);
      })
      .slice(0, 3);
  }, [storesWithProductCount, keyword]);

  const resultCount =
    filteredProducts.length + filteredStores.length;

  return (
    <div className="space-y-12">

      {/* HERO SECTION */}
      <section className="
        overflow-hidden rounded-3xl
        bg-[#E8F4EB] px-6 py-10
        sm:px-10 sm:py-14
      ">
        <div className="max-w-2xl">

          <span className="
            inline-flex items-center gap-2
            rounded-full bg-white px-3 py-1.5
            text-xs font-semibold text-[#246B4B]
          ">
            <Store size={14} />
            Dukung UMKM Lokal
          </span>

          <h1 className="
            mt-5 font-heading text-3xl
            font-bold leading-tight text-[#202A24]
            sm:text-4xl lg:text-5xl
          ">
            Temukan Produk Lokal,
            <span className="text-[#246B4B]">
              {" "}Dukung Usaha Sekitar.
            </span>
          </h1>

          <p className="
            mt-4 max-w-lg text-sm
            leading-7 text-[#202A24] sm:text-base
          ">
            Jelajahi berbagai produk unik dari
            pelaku UMKM lokal. Belanja lebih mudah,
            bantu usaha lokal terus berkembang.
          </p>

          <div className="mt-7 max-w-xl">
            <SearchBar
              label="Cari produk atau toko"
              value={search}
              onChange={(value) => {
                setSearch(value);
                setHasSubmittedSearch(false);
              }}
              onSubmit={() => {
                setHasSubmittedSearch(true);
              }}
              placeholder="Cari produk atau toko favoritmu..."
            />

            {hasSubmittedSearch && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-sm font-medium text-[#246B4B]"
              >
                {keyword
                  ? resultCount > 0
                    ? `Menampilkan ${resultCount} hasil untuk "${search.trim()}".`
                    : `Belum ada hasil untuk "${search.trim()}". Coba kata kunci lain.`
                  : "Menampilkan toko dan produk yang tersedia."}
              </p>
            )}
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-xs text-[#202A24]">
            <MapPin size={13} />
            Temukan beragam usaha lokal dalam satu tempat.
          </p>

        </div>
      </section>

      {/* STORE SECTION */}
      <section>

        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="
              font-heading text-xl font-bold
              text-[#202A24]
            ">
              Jelajahi UMKM
            </h2>

            <p className="mt-1 text-sm text-[#68756D]">
              Kenali toko dan usaha lokal pilihan.
            </p>
          </div>

          <Link
            to="/jelajahi"
            className="
              flex shrink-0 items-center gap-1
              text-sm font-semibold text-[#246B4B]
              hover:underline
            "
          >
            Lihat semua
            <ArrowRight size={16} />
          </Link>
        </div>

        {filteredStores.length > 0 ? (
          <div className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2 lg:grid-cols-3
          ">
            {filteredStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-6 text-center text-sm text-[#68756D]">
            Toko tidak ditemukan.
          </p>
        )}

      </section>

      {/* PRODUCT SECTION */}
      <section>

        <div className="mb-5">
          <h2 className="
            font-heading text-xl font-bold
            text-[#202A24]
          ">
            Produk Pilihan
          </h2>

          <p className="mt-1 text-sm text-[#68756D]">
            Produk menarik dari berbagai kategori UMKM.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="
            grid grid-cols-2 gap-3
            sm:grid-cols-3 sm:gap-4
            lg:grid-cols-4
          ">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(selectedProduct) => {
                  addToCart(selectedProduct.id);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="
            rounded-2xl border border-[#E5EBE6]
            bg-white p-8 text-center
          ">
            <p className="font-semibold text-[#202A24]">
              Produk tidak ditemukan
            </p>

            <p className="mt-2 text-sm text-[#68756D]">
              Coba gunakan kata kunci pencarian lainnya.
            </p>
          </div>
        )}

      </section>

    </div>
  );
}
