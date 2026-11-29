"use client";

import { createContext, use, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Category, Item, Menu } from "@/lib/menu-types";

type Line = { item: Item; cat: Category; qty: number };
type Cart = {
  ready: boolean; // false on the server and during hydration, until the saved cart is read
  menu: Menu;
  lines: Line[];
  count: number;
  total: number;
  coffees: number; // free cookies earned
  qty: (id: string) => number;
  setQty: (id: string, qty: number) => void;
  add: (id: string) => void;
  clear: () => void;
};

// ---- Saved cart: localStorage, with an in-memory copy for browsers that block storage ----
const KEY = "mamasako-cart-v2"; // v2: keys are database item ids
const listeners = new Set<() => void>();
let memory = "{}";
const read = () => { try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; } };
const write = (cart: Record<string, number>) => {
  memory = JSON.stringify(cart);
  try { localStorage.setItem(KEY, memory); } catch {}
  listeners.forEach((fn) => fn());
};
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn); // other tabs
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
};
const parse = (raw: string): Record<string, number> => {
  try { return JSON.parse(raw) ?? {}; } catch { return {}; }
};

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ menu, children }: { menu: Menu; children: ReactNode }) {
  const lookup = useMemo(() => {
    const m = new Map<string, { item: Item; cat: Category }>();
    menu.categories.forEach((cat) => cat.items.forEach((item) => m.set(item.id, { item, cat })));
    return m;
  }, [menu]);

  const raw = useSyncExternalStore(subscribe, read, () => null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const value = useMemo<Cart>(() => {
    // Items that are hidden, sold out or renamed away simply drop out of the cart
    const cart = Object.fromEntries(
      Object.entries(parse(raw ?? "{}")).filter(([id, q]) => lookup.has(id) && Number.isInteger(q) && q > 0),
    );
    const lines = Object.entries(cart).map(([id, qty]) => ({ ...lookup.get(id)!, qty }));
    const setQty = (id: string, qty: number) => {
      if (!lookup.has(id) || lookup.get(id)!.cat.instore) return;
      const next = { ...cart };
      if (qty > 0) next[id] = Math.min(qty, 50); else delete next[id];
      write(next);
    };
    return {
      ready: raw !== null, menu, lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.item.price, 0),
      // shortcut: every drink in a `coffee` category earns a cookie (incl. Hot Chocolate); confirm the rule with the client
      coffees: lines.reduce((n, l) => n + (l.cat.coffee ? l.qty : 0), 0),
      qty: (id) => cart[id] ?? 0,
      setQty,
      add: (id) => {
        if (!cart[id]) {
          setToast(`${lookup.get(id)?.item.name} added to cart`);
          clearTimeout(toastTimer.current);
          toastTimer.current = setTimeout(() => setToast(""), 1800);
        }
        setQty(id, (cart[id] ?? 0) + 1);
      },
      clear: () => write({}),
    };
  }, [raw, lookup, menu]);

  return (
    <CartContext value={value}>
      {children}
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </CartContext>
  );
}

export function useCart() {
  const c = use(CartContext);
  if (!c) throw new Error("useCart needs <CartProvider>");
  return c;
}
