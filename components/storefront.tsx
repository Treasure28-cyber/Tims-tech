'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronRight, Heart, Search, ShieldCheck, ShoppingCart, Truck, Wrench, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { categories, naira, products, services, whatsappUrl } from '@/lib/data';
import type { Product } from '@/lib/data';
import { useStore } from './store-provider';
import { ServiceIcon } from './service-icon';

function SectionTitle({ eyebrow, title, body, href, cta }: { eyebrow: string; title: string; body?: string; href?: string; cta?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>{href && <Link className="text-link" href={href}>{cta || 'Explore'} <ArrowUpRight size={17} /></Link>}</div>;
}

function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish, add } = useStore();
  const wished = wishlist.includes(product.slug);
  return <article className="product-card"><div className="product-image-wrap"><Link href={`/shop/${product.slug}`} className="product-image-link"><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className={`product-image ${product.slug === 'iphone-18-pro-256gb' || product.slug === 'smart-watch' ? 'product-image-contained' : ''}`} /></Link><button className={`wish-button ${wished ? 'wished' : ''}`} aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} onClick={() => toggleWish(product.slug)}><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button></div><div className="product-copy"><Link href={`/shop/${product.slug}`}><h3>{product.name}</h3></Link><span className="product-price">{naira(product.price)}</span><button type="button" className="add-to-cart-button" onClick={() => add(product)}><ShoppingCart size={19}/> Add to Cart</button></div></article>;
}

function ProductGrid({ list }: { list: Product[] }) { return <div className="product-grid">{list.map(product => <ProductCard key={product.slug} product={product} />)}</div>; }

const categoryImages: Record<string, string> = {
  'iPhones': '/images/iphone-18-pro-256gb-padded.webp',
  'Samsung Phones': '/images/samsung-galaxy-s26-ultra.webp',
  'Tecno Phones': '/images/tecno-camon-50-ultra-5g.webp',
  'Infinix Phones': '/images/infinix-note-50-pro-plus.webp',
  'Google Pixel': '/images/google-pixel.jpg',
  'Accessories': '/images/earpods.webp',
  'Smartwatches': '/images/smart-watch-padded.webp',
  'Gadgets & Electronics': '/images/headset-gadgets.png',
};

export function HomePage() {
  return <main>
    <section className="hero"><div className="wrap hero-inner"><div className="hero-copy"><div className="hero-label"><span className="label-mark">T</span> YOUR ONE-STOP TECH SOLUTION</div><h1>Your next phone.<br/><span>Your best tech</span><br/>experience.</h1><p>Discover quality smartphones, useful gadgets and accessories — plus dependable repairs and software services, all in one place.</p><div className="hero-actions"><Link className="button button-primary" href="/shop">Shop phones <ArrowRight size={18}/></Link><Link className="button button-outline" href="/services">Explore services <ArrowUpRight size={17}/></Link></div></div></div></section>
    <div className="brand-ribbon"><span>BUY</span><i/><span>FIX</span><i/><span>UPGRADE</span><i/><span>MORE</span><em>MADE FOR THE WAY YOU LIVE WITH TECH</em></div>
    <section className="section wrap category-section"><SectionTitle eyebrow="FIND YOUR FIT" title="A little something for every setup." body="Browse the tech you came for — and a few things you might love."/><div className="category-grid">{categories.map(category => <Link href={`/shop?category=${encodeURIComponent(category.name)}`} className={`category-card tone-${category.tone}`} key={category.name}><div className={`category-image ${category.name === 'Accessories' ? 'category-image-accessories' : ''}`}><Image src={categoryImages[category.name]} alt={`Shop ${category.name}`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" /></div><div className="category-card-copy"><h3>{category.name}</h3><span className="category-cta" aria-hidden="true"><ChevronRight size={15}/></span></div></Link>)}</div></section>
    <section className="section featured-section"><div className="wrap"><SectionTitle eyebrow="THE GOOD STUFF" title="A few favourites to get you started." body="A considered mix of phones and everyday essentials." href="/shop" cta="View all products"/><ProductGrid list={products.slice(0, 4)} /></div></section>
    <section className="service-band"><div className="wrap service-inner"><div className="service-intro"><span className="eyebrow eyebrow-light">MORE THAN A STORE</span><h2>Tech acting up?<br/><span>We can help.</span></h2><p>From a software refresh to repair advice, start with a quick chat about your device. We’ll check what’s supported and guide you from there.</p><Link href="/services" className="button button-white">Explore our services <ArrowRight size={17}/></Link></div><div className="service-list">{services.map((service, index) => <Link href="/services" className="service-row" key={service.title}><span className="service-number">0{index + 1}</span><span className="service-symbol"><ServiceIcon title={service.title} size={24}/></span><span className="service-text"><b>{service.title}</b><small>{service.body}</small></span><ArrowUpRight size={18}/></Link>)}</div></div><div className="service-decor">T</div></section>
    <section className="section wrap why-section"><SectionTitle eyebrow="A BETTER WAY TO DO TECH" title="Good tech. Good people. No fuss." body="Useful products and real support, with a bit more care at every step."/><div className="benefit-grid"><div><span className="benefit-icon"><ShieldCheck/></span><h3>Shop with confidence</h3><p>Clear product information and support when you need a hand.</p></div><div><span className="benefit-icon"><Wrench/></span><h3>Practical expertise</h3><p>Get advice from people who understand the devices you use.</p></div><div><span className="benefit-icon"><Truck/></span><h3>Delivery that works for you</h3><p>Ask us about delivery options to your location in Nigeria.</p></div><div><span className="benefit-icon"><Zap/></span><h3>More value, less hassle</h3><p>Find the right device and accessories for your everyday needs.</p></div></div></section>
    <section className="section wrap more-products"><SectionTitle eyebrow="MORE TO LOVE" title="Useful tech, thoughtfully picked." href="/shop" cta="Browse the shop"/><ProductGrid list={products.slice(4)} /></section>
    <section className="promo-section"><div className="wrap promo-card"><div className="promo-orbit orbit-one"/><div className="promo-orbit orbit-two"/><div className="promo-content"><span className="eyebrow eyebrow-light">A GOOD PLACE TO START</span><h2>Great tech.<br/>Better everyday.</h2><p>Find devices and little upgrades that fit the way you live, work and stay connected.</p><Link href="/shop" className="button button-white">Explore the collection <ArrowRight size={17}/></Link></div><div className="promo-side"><span>BUY · FIX<br/>UPGRADE · MORE</span><ArrowDownRight size={42}/></div></div></section>
  </main>;
}

export function ShopPage({ initialCategory = '' }: { initialCategory?: string }) {
  const { shopQuery, setShopQuery } = useStore();
  const query = shopQuery;
  const [category, setCategory] = useState(initialCategory);
  const filtered = useMemo(() => products.filter(product => (!category || product.category === category) && `${product.name} ${product.brand} ${product.category} ${product.specs.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <main className="shop-page-main"><section className="shop-hero"><div className="wrap shop-hero-content"><span className="eyebrow eyebrow-light">THE TIMS TECH SHOP</span><h1>Find your next favourite.</h1><p>Phones, gadgets and accessories for everyday life.</p><form className="search-box shop-search-box" role="search" data-shop-search-source onSubmit={event => event.preventDefault()}><Search size={20}/><input value={query} onChange={event => setShopQuery(event.target.value)} placeholder="Search phones, gadgets and accessories" aria-label="Search products"/><button type="submit" aria-label="Search products"><Search className="shop-search-button-icon" size={18}/><span>Search</span></button></form></div></section><div className="wrap shop-content"><div className="filter-row"><button className={!category ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory('')}>All products</button>{categories.map(item => <button className={category === item.name ? 'filter-chip selected' : 'filter-chip'} key={item.name} onClick={() => setCategory(item.name)}>{item.name}</button>)}</div><div className="results-line"><span>{filtered.length} products</span><span>Prices are shown in Naira</span></div>{filtered.length ? <ProductGrid list={filtered}/> : <div className="empty-state"><Search/><h2>No products found</h2><p>Try another search or choose a different category.</p><button className="button button-primary" onClick={() => {setShopQuery(''); setCategory('');}}>Show all products</button></div>}</div></main>;
}

export function ProductPage({ product }: { product: Product }) {
  const { wishlist, toggleWish, add } = useStore(); const wished = wishlist.includes(product.slug);
  return <main className="page-main"><div className="wrap"><div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><Link href="/shop">Shop</Link><ChevronRight size={14}/><span>{product.name}</span></div><div className="detail-layout"><div className="detail-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 800px) 100vw, 55vw"/><span className="demo-tag">DEMO LISTING</span></div><div className="detail-copy"><span className="eyebrow">{product.brand} / {product.category}</span><h1>{product.name}</h1><p className="detail-price">{naira(product.price)}</p><span className="detail-disclaimer">Demonstration price · confirm current price and availability with TIMS TECH.</span><p className="detail-description">{product.description}</p><div className="detail-specs">{product.specs.map(spec => <span key={spec}><Check size={15}/>{spec}</span>)}</div><div className="detail-actions"><button type="button" className="button button-primary" onClick={() => add(product)}>Add to Cart <ShoppingCart size={19}/></button><button className={`button button-outline ${wished ? 'selected-wish' : ''}`} onClick={() => toggleWish(product.slug)}><Heart size={17} fill={wished ? 'currentColor' : 'none'}/>{wished ? 'Saved' : 'Save'}</button></div><a className="text-link detail-service-link" href={whatsappUrl(`Hello TIMS TECH, I have a question about ${product.name}.`)} target="_blank" rel="noreferrer">Ask us about this item <ArrowUpRight size={16}/></a></div></div><section className="related-products"><SectionTitle eyebrow="KEEP EXPLORING" title="You might also like." href="/shop" cta="Shop all"/><ProductGrid list={products.filter(item => item.slug !== product.slug).slice(0, 4)}/></section></div></main>;
}
