
const STORAGE_KEY = "lokalin-app-state-v1";

export function loadAppState(fallbackState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return fallbackState;

    const parsed = JSON.parse(saved);

    return {
      ...fallbackState,
      ...parsed,

      stores: Array.isArray(parsed.stores)
        ? parsed.stores
        : fallbackState.stores,

      products: Array.isArray(parsed.products)
        ? parsed.products
        : fallbackState.products,

      cart: Array.isArray(parsed.cart)
        ? parsed.cart
        : fallbackState.cart,

      orders: Array.isArray(parsed.orders)
        ? parsed.orders
        : fallbackState.orders,

      transactions: Array.isArray(parsed.transactions)
        ? parsed.transactions
        : fallbackState.transactions,
    };
  } catch {
    return fallbackState;
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error("Gagal menyimpan data LOKALIN:", error);
  }
}
