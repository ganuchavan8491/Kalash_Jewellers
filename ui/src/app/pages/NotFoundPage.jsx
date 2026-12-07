import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 text-center">
      <p className="text-7xl font-black text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">The page you requested does not exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-2.5 font-semibold text-white">Back to home</Link>
    </div>
  );
}
