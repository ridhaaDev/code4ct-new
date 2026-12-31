import { useMemo, useSyncExternalStore } from "react";
import { courses } from "./data/courses.js";

// The cart lives in localStorage as { [courseId]: quantity } so it survives reloads
// and stays in step across tabs and across every component that reads it.
const KEY = "code4ct-cart";
export const TAX_RATE = 0.15;
export const MAX_QTY = 20;

const byId = new Map(courses.map((course) => [course.id, course]));
const listeners = new Set();

// Drop anything that is not a known, priced course with a sensible quantity
function clean(raw) {
  const next = {};
  if (raw && typeof raw === "object") {
    for (const [id, qty] of Object.entries(raw)) {
      const course = byId.get(id);
      if (course && course.price !== null && Number.isInteger(qty) && qty > 0) {
        next[id] = Math.min(qty, MAX_QTY);
      }
    }
  }
  return next;
}

function read() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return {};
  }
}

let cart = read();

function commit(next) {
  cart = clean(next);
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    // Storage full or blocked: the cart still works for this visit
  }
  listeners.forEach((listener) => listener());
}

// Another tab changed the cart
window.addEventListener("storage", (e) => {
  if (e.key === KEY || e.key === null) {
    cart = read();
    listeners.forEach((listener) => listener());
  }
});

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const setQty = (id, qty) => commit({ ...cart, [id]: qty });
export const addToCart = (id) => setQty(id, (cart[id] || 0) + 1);
export const removeFromCart = (id) => setQty(id, 0);
export const clearCart = () => commit({});

export function useCart() {
  const quantities = useSyncExternalStore(subscribe, () => cart);

  return useMemo(() => {
    const lines = courses
      .filter((course) => quantities[course.id])
      .map((course) => ({ ...course, qty: quantities[course.id], total: course.price * quantities[course.id] }));
    const subtotal = lines.reduce((sum, line) => sum + line.total, 0);

    return {
      quantities,
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      subtotal,
      tax: subtotal * TAX_RATE,
      total: subtotal * (1 + TAX_RATE),
    };
  }, [quantities]);
}

// R1,800 for whole prices, R2,070.00 for totals
export const rand = (amount, decimals = 0) =>
  "R" + amount.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
