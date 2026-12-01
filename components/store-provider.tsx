'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '@/lib/data';

type CartLine = { product: Product; quantity: number };
type StoreState = { cart: CartLine[]; wishlist: string[]; lastAdded: Product | null; shopQuery: string; setShopQuery: (query: string) => void; clearLastAdded: () => void; add: (product: Product) => void; remove: (slug: string) => void; quantity: (slug: string, n: number) => void; toggleWish: (slug: string) => void };
const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [lastAdded, setLastAdded] = useState<Product | null>(null);
  const [shopQuery, setShopQuery] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem('tims-cart') || '[]')); setWishlist(JSON.parse(localStorage.getItem('tims-wishlist') || '[]')); } catch { /* Ignore invalid browser data. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { localStorage.setItem('tims-cart', JSON.stringify(cart)); localStorage.setItem('tims-wishlist', JSON.stringify(wishlist)); } }, [cart, wishlist, ready]);
  const value = useMemo<StoreState>(() => ({
    cart, wishlist, lastAdded, shopQuery, setShopQuery,
    clearLastAdded: () => setLastAdded(null),
    add: (product) => { setCart(current => { const line = current.find(item => item.product.slug === product.slug); return line ? current.map(item => item.product.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { product, quantity: 1 }]; }); setLastAdded(product); },
    remove: (slug) => setCart(current => current.filter(item => item.product.slug !== slug)),
    quantity: (slug, n) => setCart(current => current.map(item => item.product.slug === slug ? { ...item, quantity: Math.max(1, n) } : item)),
    toggleWish: (slug) => setWishlist(current => current.includes(slug) ? current.filter(item => item !== slug) : [...current, slug]),
  }), [cart, wishlist, lastAdded, shopQuery]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() { const value = useContext(StoreContext); if (!value) throw new Error('StoreProvider is missing'); return value; }
