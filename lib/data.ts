export const categories = [
  { name: 'iPhones', detail: 'Find your next iPhone', icon: 'â–£', tone: 'blue' },
  { name: 'Samsung Phones', detail: 'Galaxy, made for you', icon: 'â—ˆ', tone: 'violet' },
  { name: 'Tecno Phones', detail: 'Smart choices, every day', icon: 'â—†', tone: 'rose' },
  { name: 'Infinix Phones', detail: 'More power for less', icon: 'âœ³', tone: 'amber' },
  { name: 'Google Pixel', detail: 'Google phones for everyday', icon: 'G', tone: 'blue' },
  { name: 'Accessories', detail: 'The little things that matter', icon: 'âŒ', tone: 'green' },
  { name: 'Smartwatches', detail: 'Stay in your rhythm', icon: 'â—·', tone: 'cyan' },
  { name: 'Gadgets & Electronics', detail: 'Useful tech for daily life', icon: 'âŒ˜', tone: 'slate' },
];


export type Product = { slug: string; brand: string; name: string; category: string; description: string; price: number; image: string; specs: string[] };
export const products: Product[] = [
  { slug: 'iphone-18-pro-256gb', brand: 'Apple', name: 'iPhone 18 Pro', category: 'iPhones', description: 'A premium iPhone with a vivid display and advanced camera system.', price: 1095000, image: '/images/iphone-18-pro-256gb-padded.webp', specs: ['256GB', 'Burgundy', 'Demo listing'] },
  { slug: 'galaxy-s26-ultra', brand: 'Samsung', name: 'Galaxy S26 Ultra', category: 'Samsung Phones', description: 'A premium Galaxy phone with a large display and versatile camera system.', price: 1240000, image: '/images/samsung-galaxy-s26-ultra.webp', specs: ['256GB', 'Violet', 'Demo listing'] },
  { slug: 'tecno-camon-50-ultra-5g', brand: 'Tecno', name: 'Camon 50 Ultra 5G', category: 'Tecno Phones', description: 'A camera-focused smartphone with a modern design and 5G connectivity.', price: 385000, image: '/images/tecno-camon-50-ultra-5g.webp', specs: ['256GB', 'Dark', 'Demo listing'] },
  { slug: 'infinix-note-50-pro-plus', brand: 'Infinix', name: 'Note 50 Pro+', category: 'Infinix Phones', description: 'A large-screen smartphone designed for entertainment and everyday use.', price: 415000, image: '/images/infinix-note-50-pro-plus.webp', specs: ['256GB', 'Purple', 'Demo listing'] },
  { slug: 'buds-wireless', brand: 'Soundcore', name: 'Wireless Earbuds', category: 'Accessories', description: 'Comfortable wireless audio for calls, commutes and playlists.', price: 68500, image: '/images/earpods.webp', specs: ['Bluetooth', 'Charging case', 'Demo listing'] },
  { slug: 'smart-watch', brand: 'Amazfit', name: 'Active Smartwatch', category: 'Smartwatches', description: 'A lightweight smartwatch for everyday activity and notifications.', price: 138000, image: '/images/smart-watch-padded.webp', specs: ['1.75â€ display', 'Black', 'Demo listing'] },
  { slug: 'power-bank', brand: 'Anker', name: 'Power Bank 20K', category: 'Gadgets & Electronics', description: 'Portable power with high capacity for busy days on the move.', price: 92500, image: '/images/power-bank-20watt.webp', specs: ['20,000mAh', 'USB-C', 'Demo listing'] },
  { slug: 'fast-charger', brand: 'Anker', name: '30W USB-C Charger', category: 'Gadgets & Electronics', description: 'A compact fast charger for compatible phones and small devices.', price: 46500, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=85', specs: ['30W output', 'USB-C', 'Demo listing'] },
];

export const services = [
  { title: 'Flashing & Software Upgrades', body: 'Software updates, installation and troubleshooting.', icon: 'â†»' },
  { title: 'Phone Repairs', body: 'Assessment and repair support for common phone faults.', icon: 'âŒ•' },
  { title: 'FRP & Bypass Support', body: 'Account access help after device ownership is verified.', icon: 'â—‰' },
  { title: 'Network Services', body: 'Help with supported network and SIM setup issues.', icon: 'âŒ' },
];

// Primary WhatsApp is set to the first number supplied in the project brief.
export const contact = { email: 'support@timstech.com', phones: ['09046116130', '+234 901 407 3802', '+234 812 345 6789'], whatsapp: '2349046116130' };
export const naira = (amount: number) => `\u20A6${amount.toLocaleString('en-NG')}`;
export const whatsappUrl = (message: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

