import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { products } from '../data/dummy-data/products';
import { ProductCard } from '../components/ProductCard';
import { getWhatsAppUrl } from '../utils/whatsapp';

const inr = (n) => `Rs. ${Number(n).toLocaleString('en-IN')}`;

export function ProductDetailPage() {
  const { slug } = useParams();

  const product = useMemo(() => products.find((p) => p.slug === slug), [slug]);
  const relatedProducts = useMemo(
    () => products.filter((item) => item.category === product?.category && item.id !== product?.id).slice(0, 4),
    [product]
  );

  if (!product) return <div className="mx-auto max-w-7xl px-4 py-10">Product not found.</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-brand-700 dark:text-zinc-300"><ArrowLeft className="h-4 w-4" />Back</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl border border-sand-200 bg-sand-100 dark:border-zinc-800 dark:bg-zinc-800">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-zinc-500">{product.category}</p>
          <h1 className="mt-1 font-serif text-4xl font-bold">{product.name}</h1>
          <p className="mt-4 text-3xl font-bold text-brand-700">{inr(product.price)}</p>
          <p className="mt-5 text-zinc-600 dark:text-zinc-400">{product.description}</p>
          <div className="mt-4 grid gap-2 rounded-xl bg-sand-50 p-4 text-sm dark:bg-zinc-800/60">
            <p><span className="font-semibold">Purity:</span> {product.purity}</p>
            <p><span className="font-semibold">Metal:</span> {product.karat}</p>
          </div>
          <a
            href={getWhatsAppUrl(`Hi Kalash Jewellers, I would like to know more about ${product.name}. Please share availability and details.`)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white hover:bg-brand-600"
          >
            <MessageCircle className="h-4 w-4" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>

      {relatedProducts.length ? (
        <section className="mt-12">
          <h2 className="font-serif text-3xl font-bold">Related Products</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
