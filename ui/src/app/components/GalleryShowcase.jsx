import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { categoryGallery } from '../data/categoryGallery';

const SIDE_INTERVAL_MS = 5000;
const CENTER_INTERVAL_MS = 3000;
const SAFE_FALLBACK_IMAGE =
  'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop';

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function CyclingImage({ images, baseIndex, alt, className }) {
  const safeImages = Array.isArray(images) && images.length ? images : [];
  const [fallbackShift, setFallbackShift] = useState(0);
  const [useSafeFallback, setUseSafeFallback] = useState(false);

  useEffect(() => {
    setFallbackShift(0);
    setUseSafeFallback(false);
  }, [baseIndex, images]);

  if (!safeImages.length || useSafeFallback) {
    return <img src={SAFE_FALLBACK_IMAGE} alt={alt} className={className} />;
  }

  const src = safeImages[(baseIndex + fallbackShift) % safeImages.length];

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        setFallbackShift((value) => {
          const next = value + 1;
          if (next >= safeImages.length) {
            setUseSafeFallback(true);
            return value;
          }
          return next;
        });
      }}
    />
  );
}

export function GalleryShowcase() {
  const categories = useMemo(() => shuffle(categoryGallery).slice(0, 12), []);
  const slotClasses = useMemo(
    () =>
      shuffle([
        'slot-top-1',
        'slot-top-2',
        'slot-top-3',
        'slot-top-4',
        'slot-left-1',
        'slot-left-2',
        'slot-right-1',
        'slot-right-2',
        'slot-bottom-1',
        'slot-bottom-2',
        'slot-bottom-3',
        'slot-bottom-4',
      ]),
    []
  );
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id || null);
  const [sideTick, setSideTick] = useState(0);
  const [centerTick, setCenterTick] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  const sideSeeds = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category.id, Math.floor(Math.random() * category.images.length)])
      ),
    [categories]
  );

  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) || categories[0] || null;

  useEffect(() => {
    const sideTimer = window.setInterval(() => setSideTick((value) => value + 1), SIDE_INTERVAL_MS);
    return () => window.clearInterval(sideTimer);
  }, []);

  useEffect(() => {
    const centerTimer = window.setInterval(() => setCenterTick((value) => value + 1), CENTER_INTERVAL_MS);
    return () => window.clearInterval(centerTimer);
  }, []);

  useEffect(() => {
    if (!viewerOpen) return undefined;

    const onKeyDown = (event) => {
      if (!activeCategory) return;
      if (event.key === 'Escape') setViewerOpen(false);
      if (event.key === 'ArrowRight') {
        setViewerIndex((value) => (value + 1) % activeCategory.images.length);
      }
      if (event.key === 'ArrowLeft') {
        setViewerIndex((value) => (value - 1 + activeCategory.images.length) % activeCategory.images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewerOpen, activeCategory]);

  if (!categories.length || !activeCategory) return null;

  const centerImageIndex = centerTick % activeCategory.images.length;

  const nextViewer = () => {
    setViewerIndex((value) => (value + 1) % activeCategory.images.length);
  };

  const prevViewer = () => {
    setViewerIndex((value) => (value - 1 + activeCategory.images.length) % activeCategory.images.length);
  };

  const openViewer = () => {
    setViewerIndex(centerImageIndex);
    setViewerOpen(true);
  };

  const renderSideTile = (category, className) => {
    const seed = sideSeeds[category.id] || 0;
    const imageIndex = (seed + sideTick) % category.images.length;
    return (
      <button
        key={category.id}
        type="button"
        className={`category-tile ${className} ${activeCategoryId === category.id ? 'is-active' : ''}`}
        onClick={() => setActiveCategoryId(category.id)}
      >
        <CyclingImage
          images={category.images}
          baseIndex={imageIndex}
          alt={category.name}
          className="category-tile-image"
        />
        <span className="category-tile-label">{category.name}</span>
      </button>
    );
  };

  return (
    <section className="home-section section-fade">
      <div className="home-head">
        <div>
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Gallery</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Side cards auto-change every 5s, center every 3s.
          </p>
        </div>
      </div>

      <div className="category-showcase-grid">
        {categories.map((category, idx) => renderSideTile(category, slotClasses[idx]))}

        <button type="button" className="category-center-tile" onClick={openViewer}>
          <CyclingImage
            images={activeCategory.images}
            baseIndex={centerImageIndex}
            alt={activeCategory.name}
            className="category-center-image"
          />
          <div className="category-center-overlay">
            <p className="category-center-title">All Photos</p>
          </div>
        </button>
      </div>

      {viewerOpen ? (
        <div className="category-viewer-backdrop" role="dialog" aria-modal="true" onClick={() => setViewerOpen(false)}>
          <button
            type="button"
            className="category-viewer-close"
            onClick={() => setViewerOpen(false)}
            aria-label="Close viewer"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="category-viewer-nav category-viewer-prev"
            onClick={(event) => {
              event.stopPropagation();
              prevViewer();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div onClick={(event) => event.stopPropagation()}>
            <CyclingImage
              images={activeCategory.images}
              baseIndex={viewerIndex}
              alt={activeCategory.name}
              className="category-viewer-image"
            />
          </div>
          <button
            type="button"
            className="category-viewer-nav category-viewer-next"
            onClick={(event) => {
              event.stopPropagation();
              nextViewer();
            }}
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
