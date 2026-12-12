
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

import { stores } from "../data/stores";
import { products } from "../data/products";

import {
  loadAppState,
  saveAppState,
} from "../utils/storage";

const AppContext = createContext(null);

// INITIAL DATA
const initialState = {
  stores,
  products,
  cart: [],
  orders: [],
  transactions: [],
  activeStoreId: stores[0]?.id ?? null,
};

// REDUCER
function appReducer(state, action) {
  switch (action.type) {

    case "ADD_TO_CART": {
      const product = state.products.find(
        (item) => item.id === action.payload.productId
      );

      if (!product || !product.storeId) return state;

      const stock = Number(product.stock) || 0;

      if (stock <= 0) return state;

      const requested = Math.max(
        1,
        Math.floor(Number(action.payload.quantity) || 1)
      );

      const existing = state.cart.find(
        (item) => item.productId === product.id
      );

      const currentQuantity = existing?.quantity || 0;

      const nextQuantity = Math.min(
        stock,
        currentQuantity + requested
      );

      if (nextQuantity === currentQuantity) return state;

      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: nextQuantity }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            productId: product.id,
            storeId: product.storeId,
            quantity: nextQuantity,
          },
        ],
      };
    }

    case "UPDATE_CART_QUANTITY": {
      const { productId, quantity } = action.payload;

      if (quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(
            (item) => item.productId !== productId
          ),
        };
      }

      const product = state.products.find(
        (item) => item.id === productId
      );

      if (!product) return state;

      const nextQuantity = Math.min(
        Math.floor(Number(quantity)),
        Number(product.stock) || 0
      );

      if (nextQuantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(
            (item) => item.productId !== productId
          ),
        };
      }

      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: nextQuantity }
            : item
        ),
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.productId !== action.payload
        ),
      };

    case "CLEAR_STORE_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.storeId !== action.payload
        ),
      };

    case "SET_ACTIVE_STORE": {
      const exists = state.stores.some(
        (store) => store.id === action.payload
      );

      if (!exists) return state;

      return {
        ...state,
        activeStoreId: action.payload,
      };
    }

    default:
      return state;
  }
}

// PROVIDER
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState,
    loadAppState
  );

  // SAVE DATA
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // CART DETAILS
  const cartItems = useMemo(() => {
    return state.cart
      .map((item) => {
        const product = state.products.find(
          (product) => product.id === item.productId
        );

        if (!product) return null;

        const store = state.stores.find(
          (store) => store.id === item.storeId
        );

        return {
          ...product,
          quantity: item.quantity,
          storeName: store?.name || "UMKM Lokal",
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean);
  }, [state.cart, state.products, state.stores]);

  // GROUP CART BY STORE
  const cartGroups = useMemo(() => {
    const groups = {};

    cartItems.forEach((item) => {
      if (!groups[item.storeId]) {
        groups[item.storeId] = {
          storeId: item.storeId,
          storeName: item.storeName,
          items: [],
          subtotal: 0,
        };
      }

      groups[item.storeId].items.push(item);
      groups[item.storeId].subtotal += item.lineTotal;
    });

    return Object.values(groups);
  }, [cartItems]);

  // CART SUMMARY
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.lineTotal,
    0
  );

  // STORE PRODUCT COUNTS
  const storesWithProductCount = useMemo(() => {
    return state.stores.map((store) => ({
      ...store,
      productCount: state.products.filter(
        (product) => product.storeId === store.id
      ).length,
    }));
  }, [state.stores, state.products]);

  // ACTIONS
  function addToCart(productId, quantity = 1) {
    dispatch({
      type: "ADD_TO_CART",
      payload: { productId, quantity },
    });
  }

  function updateCartQuantity(productId, quantity) {
    dispatch({
      type: "UPDATE_CART_QUANTITY",
      payload: { productId, quantity },
    });
  }

  function removeFromCart(productId) {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: productId,
    });
  }

  function clearStoreCart(storeId) {
    dispatch({
      type: "CLEAR_STORE_CART",
      payload: storeId,
    });
  }

  function setActiveStore(storeId) {
    dispatch({
      type: "SET_ACTIVE_STORE",
      payload: storeId,
    });
  }

  const value = {
    ...state,

    cartItems,
    cartGroups,
    cartCount,
    cartSubtotal,
    storesWithProductCount,

    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearStoreCart,
    setActiveStore,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// CUSTOM HOOK
export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useApp harus digunakan di dalam AppProvider"
    );
  }

  return context;
}
