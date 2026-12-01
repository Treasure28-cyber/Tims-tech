'use client';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { products } from '@/lib/data';
import { useStore } from '@/components/store-provider';
export default function Wishlist() { const { wishlist } = useStore(); const saved = products.filter(product => wishlist.includes(product.slug)); return <main className="page-main"><div className="wrap"><div className="page-heading"><div><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist</h1><p>Keep the things you like close by.</p></div><span className="catalog-mark">TT / 07</span></div>{saved.length ? <div className="product-grid">{saved.map(p => <Link key={p.slug} href={`/shop/${p.slug}`} className="wishlist-link"><Heart size={20}/><h2>{p.name}</h2><span>{p.brand}</span></Link>)}</div> : <div className="empty-state"><Heart/><h2>No saved products yet.</h2><p>Tap the heart on a product to keep it here.</p><Link className="button button-primary" href="/shop">Browse the shop</Link></div>}</div></main>; }
