import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { Search, Menu, X, Sun, Moon, Shield, Phone, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { getWhatsAppUrl } from '../utils/whatsapp';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

function navClass({ isActive }) {
  return isActive ? 'text-brand-700 font-semibold' : 'text-zinc-700 hover:text-brand-600 dark:text-zinc-200';
}

export function Header() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [logoError, setLogoError] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    setSearchQuery('');
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header sticky top-0 z-50 border-b border-sand-200 bg-white/95 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between gap-3 py-3">
          <Link to="/" className="group flex min-w-0 items-center gap-2">
            {!logoError ? (
              <img
                src="/logo.jpg"
                alt="Kalash Jewellers logo"
                className="h-10 w-10 rounded-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="rounded-full bg-brand-500/15 p-2 text-brand-600"><Shield className="h-4 w-4" /></span>
            )}
            <div>
              <p className="font-serif text-xl font-bold leading-5 tracking-tight text-brand-700 sm:text-2xl">Kalash</p>
              <p className="text-[9px] uppercase tracking-[0.22em] text-zinc-500 sm:text-[11px]">Jewellers</p>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden flex-1 px-4 lg:block">
            <div className="relative mx-auto max-w-xl">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search designs..."
                className="w-full rounded-full border border-sand-300 bg-sand-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 dark:border-zinc-700 dark:bg-zinc-900"
              />
            </div>
          </form>

          <div className="hidden items-center gap-2 md:flex">
            <button onClick={toggleTheme} className="rounded-full p-2 hover:bg-sand-100 dark:hover:bg-zinc-800" aria-label="theme">
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <a href="tel:+919137751526" className="inline-flex items-center gap-1 rounded-full border border-sand-300 px-4 py-2 text-sm dark:border-zinc-700">
              <Phone className="h-4 w-4" />
              Call
            </a>
            <Link to="/contact" className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">Contact</Link>
          </div>

          <button onClick={() => setMobileMenuOpen((v) => !v)} className="rounded-full p-2 transition hover:bg-sand-100 dark:hover:bg-zinc-800 md:hidden" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <nav className="hidden py-2 text-sm md:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navClass} end={item.to === '/'}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {mobileMenuOpen ? (
        <div className="mobile-nav border-t border-sand-200 bg-white px-4 py-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <form onSubmit={handleSearch} className="mb-4">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jewellery..."
              aria-label="Search jewellery"
              className="w-full rounded-lg border border-sand-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
            />
          </form>
          <div className="grid gap-1 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => (isActive ? 'rounded-md bg-sand-100 px-2 py-1.5 font-semibold text-brand-700 dark:bg-zinc-800' : 'rounded-md px-2 py-1.5')}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-sand-200 pt-4 dark:border-zinc-800">
            <button onClick={toggleTheme} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-sand-300 text-xs font-semibold dark:border-zinc-700" aria-label="Toggle color theme">
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              Theme
            </button>
            <a href="tel:+919137751526" className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-sand-300 text-xs font-semibold dark:border-zinc-700">
              <Phone className="h-4 w-4" /> Call
            </a>
            <a href={getWhatsAppUrl('Hi Kalash Jewellers, I would like to know more about your collection.')} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full bg-[#1f9d55] text-xs font-semibold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
