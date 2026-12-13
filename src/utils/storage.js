
const STORAGE_KEY = "lokalin-app-state-v1";
const CART_KEY = "lokalin-cart";

export function loadAppState(fallbackState) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return fallbackState;

    const parsed = JSON.parse(saved);
    const cart = JSON.parse(sessionStorage.getItem(CART_KEY) || "null") ?? parsed.cart;

    return {
      ...fallbackState,
      ...parsed,

      stores: Array.isArray(parsed.stores)
        ? parsed.stores
        : fallbackState.stores,

      products: Array.isArray(parsed.products)
        ? parsed.products
        : fallbackState.products,

      cart: Array.isArray(cart)
        ? cart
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
    sessionStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({...state,activeStoreId:undefined,cart:undefined})
    );
    return true;
  } catch (error) {
    console.error("Gagal menyimpan data LOKALIN:", error);
    return false;
  }
}
