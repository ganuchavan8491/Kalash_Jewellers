import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/dummy-data/products';

export function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const ordering = searchParams.get('ordering') || '';
  const minPrice = searchParams.get('price__gte') || '';
  const maxPrice = searchParams.get('price__lte') || '';

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (minPrice) {
      result = result.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((p) => p.price <= Number(maxPrice));
    }

    if (ordering === 'price') {
      result.sort((a, b) => a.price - b.price);
    } else if (ordering === '-price') {
      result.sort((a, b) => b.price - a.price);
    } else if (ordering === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, category, ordering, minPrice, maxPrice]);

  const update = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">{search ? `Results for "${search}"` : 'All Jewellery'}</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{filteredProducts.length} products found</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl border border-sand-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2"><Filter className="h-4 w-4" /><h2 className="font-semibold">Filters</h2></div>

          <label className="text-sm">Category</label>
          <select value={category} onChange={(e) => update('category', e.target.value)} className="mt-1 w-full rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
            <option value="">All</option>
            {categories.map((c) => <option key={c} value={c}>{c.replace('-', ' ')}</option>)}
          </select>

          <label className="mt-4 block text-sm">Min Price</label>
          <input type="number" value={minPrice} onChange={(e) => update('price__gte', e.target.value)} className="mt-1 w-full rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />

          <label className="mt-4 block text-sm">Max Price</label>
          <input type="number" value={maxPrice} onChange={(e) => update('price__lte', e.target.value)} className="mt-1 w-full rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />

          <label className="mt-4 block text-sm">Sort</label>
          <select value={ordering} onChange={(e) => update('ordering', e.target.value)} className="mt-1 w-full rounded-lg border border-sand-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900">
            <option value="">Default</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
        </aside>

        <section>
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
