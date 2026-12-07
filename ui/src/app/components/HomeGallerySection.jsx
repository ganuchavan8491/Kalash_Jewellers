import { products } from '../data/dummy-data/products';

const gallerySlides = products.slice(0, 12).map((product) => ({
  src: product.image.replace('w=1200', 'w=1000&h=1000&fit=crop'),
  alt: product.name,
}));

export function HomeGallerySection() {
  return (
    <section className="home-section gallery-section">
      <div className="home-head">
        <div>
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Gallery</h2>
          <p className="text-zinc-600 dark:text-zinc-400">A quick look at our jewellery style categories.</p>
        </div>
      </div>
      <div className="anim-3d-gallery-scroll-wrap">
        <div className="anim-3d-gallery-wrapper">
          <div className="anim-3d-gallery-wrap" style={{ '--qty': gallerySlides.length }}>
            {gallerySlides.map((slide, index) => (
              <div key={slide.src} className="anim-3d-gallery-card" style={{ '--position': index + 1 }}>
                <img src={slide.src} alt={slide.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
