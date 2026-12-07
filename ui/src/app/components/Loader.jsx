import { Gem, Heart, ShoppingBag, ShoppingCart, Sparkles, Truck } from 'lucide-react';

const loaderIcons = [Gem, Sparkles, Heart, ShoppingCart, ShoppingBag, Truck];

export function Loader({ fullScreen = false }) {
  return (
    <div className={fullScreen ? 'fixed inset-0 z-[140] flex items-center justify-center bg-background/95 backdrop-blur-sm' : 'flex min-h-[320px] items-center justify-center'}>
      <div className="loader-shell">
        <div className="loader-ring" />
        <div className="loader-icon-stack">
          {loaderIcons.map((Icon, index) => (
            <Icon
              key={index}
              className="loader-icon text-brand-600"
              style={{ animationDelay: `${index * 0.7}s` }}
              strokeWidth={1.8}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
