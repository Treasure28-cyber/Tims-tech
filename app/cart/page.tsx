'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { naira } from '@/lib/data';
import { useStore } from '@/components/store-provider';

export default function Cart() {
  const { cart, quantity, remove } = useStore();
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return <main className="page-main"><div className="wrap">
    <div className="page-heading"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping cart</h1><p>Review your items and quantities before checkout.</p></div><span className="catalog-mark">TT / 05</span></div>
    {!cart.length ? <div className="empty-state"><ShoppingBag/><h2>Your cart is empty.</h2><p>Add products to your cart and they will appear here.</p><Link className="button button-primary" href="/shop">Browse products <ArrowRight size={19}/></Link></div> : <div className="cart-layout"><div className="cart-lines">{cart.map(({product, quantity: count}) => <article className="cart-line" key={product.slug}><Link className="cart-thumb" href={`/shop/${product.slug}`}><Image src={product.image} alt={product.name} fill sizes="120px"/></Link><div className="cart-line-info"><span className="product-brand">{product.brand}</span><Link href={`/shop/${product.slug}`}><h2>{product.name}</h2></Link><b>{naira(product.price)}</b><div className="qty-control"><button aria-label={`Decrease ${product.name} quantity`} onClick={() => quantity(product.slug, count - 1)}><Minus size={17}/></button><span>{count}</span><button aria-label={`Increase ${product.name} quantity`} onClick={() => quantity(product.slug, count + 1)}><Plus size={17}/></button></div><div className="cart-line-total">Item total: <b>{naira(product.price * count)}</b></div></div><button className="remove-button" onClick={() => remove(product.slug)} aria-label={`Remove ${product.name} from cart`}><Trash2 size={20}/></button></article>)}</div><aside className="summary-card"><h2>Order summary</h2><div><span>Subtotal</span><b>{naira(subtotal)}</b></div><div><span>Delivery</span><span>Confirmed at checkout</span></div><div className="summary-total"><span>Total before delivery</span><b>{naira(subtotal)}</b></div><Link href="/checkout" className="button button-primary">Proceed to Checkout <ArrowRight size={19}/></Link><small>Delivery and current product availability will be confirmed before you place your order.</small><Link href="/shop" className="text-link">Continue shopping</Link></aside></div>}
  </div></main>;
}