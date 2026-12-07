import { Link } from 'react-router';
import { Facebook, Instagram, Youtube, Mail, MapPin, Phone, Heart } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sand-50/70 dark:bg-zinc-950/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="Kalash Jewellers logo" className="h-10 w-10 rounded-full object-cover" />
            <h3 className="font-serif text-2xl font-bold text-brand-700">Kalash Jewellers</h3>
          </div>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            Bridal jewellery, gold sets, and festive collections.
          </p>
          <div className="mt-4 flex gap-2">
            <a href="https://facebook.com/kalashjewellers17" target="_blank" rel="noreferrer" className="rounded-full bg-white p-2 shadow-sm dark:bg-zinc-900"><Facebook className="h-4 w-4" /></a>
            <a href="https://instagram.com/kalashjewellers.nm" target="_blank" rel="noreferrer" className="rounded-full bg-white p-2 shadow-sm dark:bg-zinc-900"><Instagram className="h-4 w-4" /></a>
            <a href="https://www.youtube.com/@kalashjewellers" target="_blank" rel="noreferrer" className="rounded-full bg-white p-2 shadow-sm dark:bg-zinc-900"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Jewellery</Link></li>
            <li><Link to="/products?category=rings">Rings</Link></li>
            <li><Link to="/products?category=necklaces">Necklaces</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="/#about-us">About Us</a></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/products">Products</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-semibold">Contact</h4>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" /> Kamothe, Navi Mumbai - 410209</p>
          <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-600" /> +91 91377 51526</p>
          <p className="flex min-w-0 items-center gap-2 break-all"><Mail className="h-4 w-4 shrink-0 text-brand-600" /> support@kalashjewellers.com</p>
          <p>Sat-Thu: 10:00 AM - 09:30 PM | Friday Closed</p>
        </div>
      </div>
      <div className="px-4 pb-6 text-center text-xs text-zinc-500">
        <div>&copy; {year} Kalash Jewellers | All rights reserved.</div>
        <div className="mt-1 inline-flex items-center gap-1">
          Created with <Heart className="h-3.5 w-3.5 text-red-500" fill="currentColor" /> Ganesh Chavan
        </div>
      </div>
    </footer>
  );
}
