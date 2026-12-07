import { Link } from 'react-router';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

const inr = (value) => `Rs. ${Number(value).toLocaleString('en-IN')}`;

export function ProductCard({ product }) {
  const inquiryMessage = `Hi Kalash Jewellers, I would like to know more about ${product.name}. Please share availability and details.`;

  return (
    <article className="catalogue-card group overflow-hidden rounded-2xl border border-sand-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <Link to={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-sand-100/70 dark:bg-zinc-800">
          <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="catalogue-purity">{product.karat}</span>
        </div>
        <div className="px-3 pb-2 pt-4 sm:px-4">
          <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-500 sm:text-xs">{product.category || 'Jewellery'}</p>
          <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-5 sm:text-base">{product.name}</h3>
          <p className="mt-2 text-base font-bold text-brand-700 sm:text-lg">{inr(product.price)}</p>
          <p className="mt-1 text-[11px] text-zinc-500 sm:text-xs">{product.karat} | {product.purity}</p>
        </div>
      </Link>
      <div className="grid grid-cols-2 gap-2 px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
        <Link to={`/products/${product.slug}`} className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-sand-300 px-2 text-xs font-semibold text-zinc-700 transition hover:border-brand-500 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-200">
          Details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <a
          href={getWhatsAppUrl(inquiryMessage)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full bg-[#1f9d55] px-2 text-xs font-semibold text-white transition hover:bg-[#178447]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          Enquire
        </a>
      </div>
    </article>
  );
}
