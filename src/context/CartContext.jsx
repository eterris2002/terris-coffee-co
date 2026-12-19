import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ALL_COFFEES, GRIND_OPTIONS, WEIGHT_OPTIONS } from "../data/coffees";

const STORAGE_KEY = "terris_coffee_basket_v1";

export const FREE_SHIPPING_THRESHOLD = 30;
export const STANDARD_SHIPPING_COST = 3.5;

const COFFEE_BY_ID = new Map(ALL_COFFEES.map((c) => [c.id, c]));

const CartContext = createContext(null);

function makeItemKey(coffeeId, weight, grind) {
  return `${coffeeId}__${weight}__${grind}`;
}

function loadInitialItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Drop invalid or discontinued coffees automatically
    return parsed.filter(
      (item) =>
        COFFEE_BY_ID.has(item.coffeeId) &&
        WEIGHT_OPTIONS.includes(item.weight) &&
        GRIND_OPTIONS.includes(item.grind) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [rawItems, setRawItems] = useState(loadInitialItems);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [rawItems]);

  const items = useMemo(() => {
    return rawItems
      .map((entry) => {
        const coffee = COFFEE_BY_ID.get(entry.coffeeId);
        if (!coffee) return null;
        const unitPrice = coffee.prices[entry.weight];
        return {
          ...entry,
          key: makeItemKey(entry.coffeeId, entry.weight, entry.grind),
          name: coffee.name,
          subtitle: coffee.subtitle,
          unitPrice,
          lineTotal: unitPrice * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [rawItems]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items]
  );

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_COST;

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const addItem = ({ coffeeId, weight, grind, quantity = 1 }) => {
    setRawItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.coffeeId === coffeeId && i.weight === weight && i.grind === grind
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(20, next[idx].quantity + quantity),
        };
        return next;
      }
      return [...prev, { coffeeId, weight, grind, quantity }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (key, nextQty) => {
    setRawItems((prev) => {
      if (nextQty <= 0) {
        return prev.filter(
          (i) => makeItemKey(i.coffeeId, i.weight, i.grind) !== key
        );
      }
      return prev.map((i) =>
        makeItemKey(i.coffeeId, i.weight, i.grind) === key
          ? { ...i, quantity: Math.min(20, nextQty) }
          : i
      );
    });
  };

  const removeItem = (key) => {
    setRawItems((prev) =>
      prev.filter((i) => makeItemKey(i.coffeeId, i.weight, i.grind) !== key)
    );
  };

  const clearCart = () => setRawItems([]);

  const value = {
    items,
    itemCount,
    subtotal,
    shipping,
    total: subtotal + shipping,
    amountToFreeShipping,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    toggleCart: () => setIsOpen((prev) => !prev),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}