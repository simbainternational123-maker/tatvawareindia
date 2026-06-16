"use client";

import { useSyncExternalStore } from "react";

export interface QuoteItem {
  slug: string;
  name: string;
  category: string;
  size?: string;
  emoji?: string;
  quantity: number;
  addedAt: number;
}

const STORAGE_KEY = "tatvaware:quote-items:v1";

export function quoteItemKey(slug: string, size?: string): string {
  return `${slug}::${size ?? ""}`;
}

let items: QuoteItem[] = [];
let initialized = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage unavailable (private mode, quota) — silently ignore
  }
}

function loadFromStorage() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) items = parsed;
    }
  } catch {
    items = [];
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    try {
      items = e.newValue ? JSON.parse(e.newValue) : [];
      notify();
    } catch {
      // malformed payload from another tab — ignore
    }
  });
}

export const quoteStore = {
  getItems: () => items,

  addItem(item: Omit<QuoteItem, "addedAt">) {
    const key = quoteItemKey(item.slug, item.size);
    const existing = items.find(
      (i) => quoteItemKey(i.slug, i.size) === key
    );
    if (existing) {
      items = items.map((i) =>
        quoteItemKey(i.slug, i.size) === key
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
      );
    } else {
      items = [...items, { ...item, addedAt: Date.now() }];
    }
    persist();
    notify();
  },

  updateQuantity(slug: string, size: string | undefined, quantity: number) {
    const qty = Math.max(1, Math.floor(quantity));
    const key = quoteItemKey(slug, size);
    items = items.map((i) =>
      quoteItemKey(i.slug, i.size) === key ? { ...i, quantity: qty } : i
    );
    persist();
    notify();
  },

  removeItem(slug: string, size: string | undefined) {
    const key = quoteItemKey(slug, size);
    items = items.filter((i) => quoteItemKey(i.slug, i.size) !== key);
    persist();
    notify();
  },

  clear() {
    items = [];
    persist();
    notify();
  },

  subscribe(listener: () => void) {
    loadFromStorage();
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

const emptySnapshot: QuoteItem[] = [];

export function useQuoteItems(): QuoteItem[] {
  return useSyncExternalStore(
    quoteStore.subscribe,
    () => quoteStore.getItems(),
    () => emptySnapshot
  );
}

export function useQuoteCount(): number {
  const items = useQuoteItems();
  return items.length;
}

export function formatQuoteMessage(
  items: QuoteItem[],
  contact: {
    name: string;
    company?: string;
    email: string;
    phone: string;
    notes?: string;
  }
): string {
  const lines: string[] = [];
  lines.push("*Quote Request — Tatvaware*");
  lines.push("");
  lines.push("I would like a quote for the following:");
  lines.push("");
  items.forEach((item, i) => {
    const sizePart = item.size ? ` — Size: ${item.size}` : "";
    lines.push(
      `${i + 1}. ${item.name} (${item.category})${sizePart} — Qty: ${item.quantity.toLocaleString("en-IN")}`
    );
  });
  lines.push("");
  lines.push("---");
  lines.push(`Name: ${contact.name}`);
  if (contact.company) lines.push(`Company: ${contact.company}`);
  lines.push(`Email: ${contact.email}`);
  lines.push(`Phone: ${contact.phone}`);
  if (contact.notes) {
    lines.push("");
    lines.push(`Notes: ${contact.notes}`);
  }
  return lines.join("\n");
}
