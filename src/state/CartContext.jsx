import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { loadLS, saveLS } from "./storage";

const CartContext = createContext(null);
const CART_KEY = "nova_cart_v1";

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD": {
      const { item, qty } = action.payload;
      const existing = state.items[item.id];
      const nextQty = (existing?.qty ?? 0) + qty;
      return {
        ...state,
        items: {
          ...state.items,
          [item.id]: { item, qty: Math.min(99, nextQty) }
        }
      };
    }
    case "REMOVE": {
      const next = { ...state.items };
      delete next[action.payload];
      return { ...state, items: next };
    }
    case "SET_QTY": {
      const { id, qty } = action.payload;
      const existing = state.items[id];
      if (!existing) return state;
      const q = Math.max(1, Math.min(99, qty));
      return { ...state, items: { ...state.items, [id]: { ...existing, qty: q } } };
    }
    case "CLEAR":
      return { ...state, items: {} };
    default:
      return state;
  }
}

const initialState = { items: {} };

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = loadLS(CART_KEY, initialState);
    dispatch({ type: "HYDRATE", payload: saved });
  }, []);

  useEffect(() => {
    saveLS(CART_KEY, state);
  }, [state]);

  const api = useMemo(() => {
    const entries = Object.values(state.items);
    const count = entries.reduce((a, it) => a + it.qty, 0);
    const subtotal = entries.reduce((a, it) => a + it.qty * it.item.price, 0);
    return {
      items: state.items,
      entries,
      count,
      subtotal,
      addToCart: (item, qty = 1) => dispatch({ type: "ADD", payload: { item, qty } }),
      removeFromCart: (id) => dispatch({ type: "REMOVE", payload: id }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", payload: { id, qty } }),
      clear: () => dispatch({ type: "CLEAR" })
    };
  }, [state]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
