import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './routes';
import { Loader } from './components/Loader';
import { CursorEffect } from './components/CursorEffect';

export default function App() {
  const [bootLoading, setBootLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const minLoaderMs = 900;

    const finishBoot = () => {
      const elapsed = Date.now() - start;
      const remain = Math.max(0, minLoaderMs - elapsed);
      window.setTimeout(() => setBootLoading(false), remain);
    };

    if (document.readyState === 'complete') {
      finishBoot();
      return undefined;
    }

    window.addEventListener('load', finishBoot, { once: true });
    return () => window.removeEventListener('load', finishBoot);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('boot-loading-cursor-none', bootLoading);
    return () => document.body.classList.remove('boot-loading-cursor-none');
  }, [bootLoading]);

  return (
    <ThemeProvider>
      {!bootLoading ? <CursorEffect /> : null}
      <RouterProvider router={router} />
      {bootLoading ? <Loader fullScreen /> : null}
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}
