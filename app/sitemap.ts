import type { MetadataRoute } from 'next';
import { products } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://timstech.com'; const pages = ['', '/shop', '/services', '/contact'].map(path => ({ url: `${base}${path}`, lastModified: new Date() })); return [...pages, ...products.map(product => ({ url: `${base}/shop/${product.slug}`, lastModified: new Date() }))]; }
