export function recordSale(state, { id, storeId, channel, items, createdAt, method, guestId, customer }) {
  if (!items.length || state.transactions.some(t => t.id === id)) return state;
  const quantities = new Map();
  const lines = [];
  let total = 0;
  for (const { productId, quantity } of items) {
    const product = state.products.find(p => p.id === productId && p.storeId === storeId);
    if (!product || product.isAvailable === false || quantities.has(productId) ||
        !Number.isInteger(quantity) || quantity < 1 || !(quantity <= product.stock)) return state;
    quantities.set(productId, quantity);
    lines.push({ productId, name: product.name, price: product.price, quantity });
    total += product.price * quantity;
  }
  const sale = { id, storeId, channel, items: lines, total, createdAt, method };
  const online = channel === "Marketplace";
  return {
    ...state,
    products: state.products.map(p => quantities.has(p.id)
      ? { ...p, stock: p.stock - quantities.get(p.id) } : p),
    transactions: [sale, ...state.transactions],
    cart: online ? state.cart.filter(p => p.storeId !== storeId) : state.cart,
    orders: online ? [{ ...sale, guestId, customer, status: "pending" }, ...state.orders] : state.orders,
  };
}
