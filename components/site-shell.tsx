'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/data';
import { useStore } from './store-provider';

export function Header() {
  const [open, setOpen] = useState(false);
  const { cart, lastAdded, clearLastAdded, shopQuery, setShopQuery } = useStore();
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const links = [['Home', '/'], ['Shop', '/shop'], ['Services', '/services'], ['Contact', '/contact']];
  const isShopPage = pathname === '/shop';
  const navSearchRef = useRef<HTMLLabelElement>(null);
  const [searchDocked, setSearchDocked] = useState(false);
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  const total = cart.reduce((n, line) => n + line.quantity, 0);
  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(clearLastAdded, 4500);
    return () => window.clearTimeout(timer);
  }, [lastAdded, clearLastAdded]);
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll<HTMLElement>([
      '.hero-copy > *', '.shop-hero-content > *', '.section-heading',
      '.category-grid > *', '.product-grid > *', '.benefit-grid > *',
      '.service-intro > *', '.service-list > *', '.promo-content > *',
      '.page-heading > *', '.detail-layout > *', '.related-products',
      '.faq-section > *', '.form-panel > *', '.contact-info > *',
      '.contact-form > *', '.cart-layout > *', '.checkout-layout > *',
      '.service-card', '.contact-card', '.summary-card'
    ].join(','));
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(element => element.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -48px 0px' });
    targets.forEach(element => {
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const navSearch = navSearchRef.current;
    if (!isShopPage || !navSearch) return;
    const source = document.querySelector<HTMLElement>('[data-shop-search-source]');
    const row = document.querySelector<HTMLElement>('.nav-row');
    if (!source || !row) return;
    let frame = 0;
    let wasDocked = false;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const from = source.getBoundingClientRect();
        const nav = row.getBoundingClientRect();
        const width = window.innerWidth <= 760 ? Math.min(window.innerWidth * .52, 205) : Math.min(360, Math.max(250, window.innerWidth * .29));
        const height = window.innerWidth <= 760 ? 46 : 52;
        const toLeft = nav.left + (nav.width - width) / 2;
        const toTop = nav.top + (nav.height - height) / 2;
        const centerDistance = from.top + from.height / 2 - (nav.top + nav.height / 2);
        const progress = Math.max(0, Math.min(1, (180 - centerDistance) / 180));
        const left = from.left + (toLeft - from.left) * progress;
        const top = from.top + (toTop - from.top) * progress;
        navSearch.style.left = `${left - nav.left}px`;
        navSearch.style.top = `${top - nav.top}px`;
        navSearch.style.width = `${from.width + (width - from.width) * progress}px`;
        navSearch.style.height = `${from.height + (height - from.height) * progress}px`;
        navSearch.style.transform = 'none';
        navSearch.style.opacity = String(progress);
        navSearch.style.visibility = progress > .01 ? 'visible' : 'hidden';
        navSearch.style.pointerEvents = progress > .92 ? 'auto' : 'none';
        source.style.opacity = String(1 - progress);
        source.style.pointerEvents = progress > .01 ? 'none' : 'auto';
        const docked = progress > .92;
        if (docked !== wasDocked) { wasDocked = docked; setSearchDocked(docked); }
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      source.style.opacity = '';
      source.style.pointerEvents = '';
      navSearch.removeAttribute('style');
      setSearchDocked(false);
    };
  }, [isShopPage]);
  return <>
    <header className={`site-header ${isHomePage ? 'home-hero-header' : ''} ${isShopPage ? 'has-shop-search' : ''} ${searchDocked ? 'search-docked' : ''}`}><div className="wrap nav-row">
      <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" className="icon-button mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <Link href="/" className="brand"><span>TIMS</span><b>TECH</b><small>BUY · FIX · UPGRADE</small></Link>
      <nav id="site-navigation" className={`${open ? 'main-nav is-open' : 'main-nav'}`} aria-label="Main navigation">{links.map(([label, href]) => { const active = isActive(href); return <Link key={label} href={href} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>; })}</nav>
      {isShopPage && <label ref={navSearchRef} className="search-box nav-shop-search" aria-label="Search products"><input value={shopQuery} onChange={event => setShopQuery(event.target.value)} placeholder="Search products" aria-label="Search products"/><button type="button" aria-label="Search products"><Search className="nav-search-icon" size={18}/><span>Search</span></button></label>}
      <div className="nav-actions"><Link aria-label={`Shopping cart, ${total} items`} aria-current={pathname.startsWith('/cart') ? 'page' : undefined} className={`icon-button cart-icon ${pathname.startsWith('/cart') ? 'is-active' : ''}`} href="/cart"><ShoppingBag />{total > 0 && <i className="count">{total}</i>}</Link></div>
    </div></header>
    {lastAdded && <div className="cart-toast" role="status" aria-live="polite"><span className="cart-toast-icon"><ShoppingBag size={21}/></span><span className="cart-toast-message"><b>{lastAdded.name}</b><small>Added to your cart</small></span><Link href="/cart" onClick={clearLastAdded}>View cart</Link><button type="button" aria-label="Dismiss cart notification" onClick={clearLastAdded}><X size={19}/></button></div>}
  </>;
}

export function Footer() {
  return <footer className="simple-footer"><div className="wrap simple-footer-inner"><Link href="/" className="brand"><span>TIMS</span><b>TECH</b><small>BUY · FIX · UPGRADE</small></Link><nav aria-label="Footer navigation"><Link href="/shop">Shop</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link></nav><a className="footer-chat" href={whatsappUrl('Hello TIMS TECH, I have a question.')} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Chat on WhatsApp</a></div><div className="wrap simple-footer-bottom"><span>© {new Date().getFullYear()} TIMS TECH</span><span>Product prices are demonstration data</span></div></footer>;
}

export function WhatsApp() {
  return <a className="whatsapp-float" href={whatsappUrl('Hello TIMS TECH, I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat with TIMS TECH on WhatsApp"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.1 11.6a8.1 8.1 0 0 1-12 7.1L4 20l1.3-3.8a8.1 8.1 0 1 1 14.8-4.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.2 7.7c.2-.4.5-.6.9-.6h.5l1 2.3-.8.9c.5 1.1 1.4 2 2.5 2.6l.9-.8 2.2 1v.5c0 .4-.2.7-.6.9-.5.3-1 .4-1.6.2-1.2-.3-2.5-1.1-3.6-2.2s-1.9-2.4-2.2-3.6c-.2-.6-.1-1.1.2-1.6Z" fill="currentColor"/></svg></a>;
}
