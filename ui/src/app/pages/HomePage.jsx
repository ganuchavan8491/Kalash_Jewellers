import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, MapPin, Phone, Sparkles, Star, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { HomeGallerySection } from '../components/HomeGallerySection';
import { products } from '../data/dummy-data/products';
import { reviews } from '../data/dummy-data/reviews';
import Counter from '../components/Counter';
import { getWhatsAppUrl } from '../utils/whatsapp';

const featuredProducts = products.slice(0, 8);
const categories = [...new Set(products.map((item) => item.category))].slice(0, 6);
const visibleReviews = reviews.slice(0, 2);
const categoryThumbMap = products.reduce((thumbs, product) => {
  if (!thumbs[product.category]) thumbs[product.category] = product.image;
  return thumbs;
}, {});
const fallbackCategoryImage = products[0]?.image ?? '';

export function HomePage() {
  const pageRef = useRef(null);
  const typingRef = useRef(null);
  const offerDismissedRef = useRef(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const submitInquiry = (event) => {
    event.preventDefault();
    const inquiry = [
      'Hi Kalash Jewellers, I would like to make an inquiry.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Requirement: ${form.message}`,
    ].join('\n');
    window.location.assign(getWhatsAppUrl(inquiry));
  };

  const closeOfferModal = () => {
    setOfferOpen(false);
    offerDismissedRef.current = true;
    if (window.gsap) {
      window.gsap.to('.floating-offer-trigger', {
        x: -180,
        duration: 0.35,
        ease: 'power2.in',
      });
    }
  };

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !pageRef.current) return;
    let hideTimer;

    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        opacity: 0,
        y: 36,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.14,
      });

      const typingEl = typingRef.current;
      if (typingEl) {
        const phrases = ['Bridal Sets', 'Daily Wear Elegance', 'Festival Collection', 'Certified Gold & Diamonds'];
        const typingTl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

        phrases.forEach((phrase) => {
          const state = { length: 0 };
          typingTl
            .to(state, {
              length: phrase.length,
              duration: 1.1,
              ease: 'none',
              onUpdate: () => {
                typingEl.textContent = phrase.slice(0, Math.round(state.length));
              },
            })
            .to({}, { duration: 0.8 })
            .to(state, {
              length: 0,
              duration: 0.55,
              ease: 'none',
              onUpdate: () => {
                typingEl.textContent = phrase.slice(0, Math.round(state.length));
              },
            });
        });
      }

      const sectionAnim = (selector, vars, triggerSelector = selector) => {
        const targets = gsap.utils.toArray(selector);
        if (!targets.length) return;

        if (!ScrollTrigger) {
          gsap.from(targets, { ...vars, clearProps: 'all' });
          return;
        }

        ScrollTrigger.create({
          trigger: triggerSelector,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            gsap.from(targets, { ...vars, clearProps: 'all' });
          },
        });
      };

      sectionAnim('.category-section', { opacity: 0, y: 30, duration: 0.9, ease: 'power2.out' });
      sectionAnim('.featured-section .home-head', { opacity: 0, x: -40, duration: 0.8, ease: 'power3.out' });
      sectionAnim('.featured-grid > *', { opacity: 0, y: 28, duration: 0.8, stagger: 0.12, ease: 'power2.out' }, '.featured-section');
      sectionAnim('.about-section .about-shell', { opacity: 0, scale: 0.97, duration: 0.9, ease: 'power2.out' });
      sectionAnim('.gallery-section .anim-3d-gallery-wrapper', { opacity: 0, y: 34, duration: 1, ease: 'power3.out' });
      sectionAnim('.reviews-section .home-head', { opacity: 0, y: 25, duration: 0.75, ease: 'power2.out' });
      sectionAnim('.reviews-grid > *', { opacity: 0, y: 24, duration: 0.75, stagger: 0.12, ease: 'power2.out' });
      sectionAnim('.videos-section .video-frame', { opacity: 0, x: 36, duration: 0.85, stagger: 0.14, ease: 'power3.out' });
      sectionAnim('.inquiry-section .inquiry-shell', { opacity: 0, y: 28, duration: 0.85, ease: 'power2.out' });

      gsap.set('.floating-offer-trigger', { x: -180 });
      if (ScrollTrigger) {
        const showOffer = () => {
          if (offerDismissedRef.current) return;
          window.clearTimeout(hideTimer);
          gsap.to('.floating-offer-trigger', {
            x: 0,
            duration: 0.45,
            ease: 'power3.out',
          });
          hideTimer = window.setTimeout(() => {
            gsap.to('.floating-offer-trigger', {
              x: -180,
              duration: 0.45,
              ease: 'power2.in',
            });
          }, 10000);
        };

        const hideOffer = () => {
          window.clearTimeout(hideTimer);
          offerDismissedRef.current = false;
          gsap.to('.floating-offer-trigger', {
            x: -180,
            duration: 0.4,
            ease: 'power2.in',
          });
        };

        ScrollTrigger.create({
          trigger: '.featured-section',
          start: 'top 90%',
          end: 'bottom 15%',
          onEnter: showOffer,
          onEnterBack: showOffer,
          onLeave: hideOffer,
          onLeaveBack: hideOffer,
        });
      } else {
        gsap.to('.floating-offer-trigger', { x: 0, duration: 0.45, ease: 'power3.out' });
      }
    }, pageRef);

    return () => {
      window.clearTimeout(hideTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="pb-12">
      <section className="clean-hero">
        <video className="clean-hero-video" autoPlay muted loop playsInline preload="metadata">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="clean-hero-overlay" />
        <div className="home-hero-content relative mx-auto w-full max-w-7xl px-4 py-16 sm:py-24 md:py-28">
          <div className="max-w-3xl">
            <p className="hero-reveal inline-flex rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur sm:text-xs">
              Since 1997 <span className="mx-2 text-[#f3d996]">✦</span> Kalash Jewellers
            </p>
            <h1 className="hero-reveal mt-5 max-w-2xl font-serif text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-7xl">
              Jewellery that makes every moment <span className="text-[#f3d996]">golden.</span>
            </h1>
            <p className="hero-reveal mt-5 max-w-xl text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              Discover timeless bridal, festive and everyday designs, crafted with care and backed by trusted quality.
            </p>
            <p className="hero-reveal mt-4 text-sm font-medium text-white sm:text-base">
              <span ref={typingRef} className="hero-typing-text" />
              <span className="hero-typing-caret" aria-hidden="true">|</span>
            </p>
            <div className="hero-reveal mt-7 grid max-w-md grid-cols-2 gap-3 sm:flex">
              <Link to="/products" className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-500 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-600 sm:px-7">
                Shop Collection
              </Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/55 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:px-7">
                Book Visit
              </Link>
            </div>
            <p className="hero-reveal mt-6 text-xs font-medium tracking-wide text-white/75 sm:text-sm">
              BIS-hallmarked gold <span className="mx-2 text-[#f3d996]">•</span> Thoughtful service <span className="mx-2 text-[#f3d996]">•</span> WhatsApp enquiries
            </p>
          </div>
        </div>
      </section>

      <section className="home-section category-section">
        <div className="home-head">
          <div>
            <p className="section-eyebrow">Find your favourite</p>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Shop by category</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 md:hidden">
            All designs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="category-card group relative isolate aspect-[4/5] min-w-0 overflow-hidden rounded-2xl border border-white/60 bg-sand-100 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1 dark:border-zinc-700"
            >
              <img
                src={categoryThumbMap[category] ?? fallbackCategoryImage}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 group-focus-visible:scale-105"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-colors duration-300 group-hover:from-black/90" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-left text-white sm:p-4">
                <span className="min-w-0">
                  <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f3d996] sm:text-[10px]">
                    Explore collection
                  </span>
                  <span className="block break-words font-serif text-base font-semibold capitalize leading-tight sm:text-lg">
                    {category.replace(/-/g, ' ')}
                  </span>
                </span>
                <span className="mb-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/15 backdrop-blur transition group-hover:border-[#f3d996] group-hover:bg-[#c99636] sm:h-9 sm:w-9">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section featured-section">
        <div className="home-head">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Featured Jewellery</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Top trending picks from our store.</p>
          </div>
          <Link to="/products" className="hidden items-center gap-2 text-sm font-semibold text-brand-700 md:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="featured-grid grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="about-us" className="home-section about-section">
        <div className="about-shell grid gap-8 rounded-3xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">About Us</h2>
            <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-300">
              Kalash Jewellers has been crafting timeless beauty since 1997, blending traditional artistry with modern design for every generation.
            </p>
            <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">
              We are committed to quality craftsmanship, elegant styles, and trusted customer service with the promise of Sahi Gold, Sahi Price.
            </p>
          </div>
          <div className="rounded-xl bg-sand-50 p-5 dark:bg-zinc-800/60">
            <h3 className="text-lg font-semibold">Store Details</h3>
            <p className="mt-4 flex items-start gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 text-brand-700" /> Shop no 15, Uma Shiv Corner, Sector 19, Kamothe, Navi Mumbai - 410209</p>
            <p className="mt-2 flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-brand-700" /> +91 91377 51526</p>
            <p className="mt-2 text-sm">Working Hours: Saturday-Thursday, 10:00 AM - 09:30 PM | Friday Closed</p>
          </div>
        </div>
      </section>

      <HomeGallerySection />
      <Counter/>

      <section className="home-section reviews-section">
        <div className="home-head">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Customer Reviews</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Feedback from our happy customers.</p>
          </div>
        </div>
        <div className="reviews-grid grid grid-cols-1 gap-4">
          {visibleReviews.map((review) => (
            <article key={review.id} className="rounded-xl border border-sand-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={`${review.id}-${index}`}
                    className={`h-4 w-4 ${index < review.rating ? 'fill-brand-600 text-brand-600' : 'text-sand-300 dark:text-zinc-600'}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">"{review.comment}"</p>
              <p className="mt-3 text-sm font-semibold">{review.author}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section videos-section">
        <div className="home-head">
          <div>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Videos</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Latest showcase videos from Kalash Jewellers.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="video-frame">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/wNece6uCoOM?autoplay=0&mute=1&loop=1&playlist=wNece6uCoOM&controls=1&rel=0&playsinline=1&modestbranding=1"
                title="Kalash Jewellers video 1"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="video-frame">
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/wNece6uCoOM?start=35&autoplay=0&mute=1&loop=1&playlist=wNece6uCoOM&controls=1&rel=0&playsinline=1&modestbranding=1"
                title="Kalash Jewellers video 2"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="home-section inquiry-section">
        <div className="inquiry-shell grid gap-8 rounded-3xl border border-sand-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="section-eyebrow">We are one message away</p>
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Quick Inquiry</h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">
              Share what you are looking for and we will help you on WhatsApp.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#eaf7ef] px-4 py-2 text-xs font-semibold text-[#187443]">
              <span className="h-2 w-2 rounded-full bg-[#1f9d55]" />
              Opens a WhatsApp chat with your inquiry ready to send
            </p>
          </div>
          <form onSubmit={submitInquiry} className="grid gap-3">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-label="Your name"
              placeholder="Your Name"
              className="min-h-12 rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm outline-none transition focus:border-brand-500 dark:border-zinc-700 dark:bg-zinc-800"
            />
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-label="Phone number"
              placeholder="Phone Number"
              className="min-h-12 rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm outline-none transition focus:border-brand-500 dark:border-zinc-700 dark:bg-zinc-800"
            />
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-label="Your requirement"
              placeholder="Your requirement"
              className="min-h-28 rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm outline-none transition focus:border-brand-500 dark:border-zinc-700 dark:bg-zinc-800"
            />
            <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#178447]">
              Send on WhatsApp
            </button>
          </form>
        </div>
      </section>

      <button type="button" className="floating-offer-trigger" onClick={() => setOfferOpen(true)}>
        {/* <span className="offer-gift-label">Tap Me</span> */}
        <img
          src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f381.png"
          alt="Gift Box"
          className="offer-gift-png"
        />
      </button>

      {offerOpen ? (
        <div className="offer-modal-backdrop" role="dialog" aria-modal="true" aria-label="Main offer">
          <div className="offer-modal">
            <button type="button" className="offer-modal-close" onClick={closeOfferModal} aria-label="Close offer">
              <X className="h-4 w-4" />
            </button>
            <div className="offer-modal-icon">
              <Sparkles className="h-6 w-6" />
            </div>
            <p className="offer-modal-kicker">Kalash Jewellers Main Offer</p>
            <h3 className="offer-modal-title">Flat 7% Making Charges on All Designs</h3>
            <p className="offer-modal-note">Limited period offer. Visit store or contact us to book your design.</p>
            <div className="offer-modal-actions">
              <Link to="/products" className="offer-modal-btn-primary" onClick={closeOfferModal}>
                Explore Designs
              </Link>
              <button type="button" className="offer-modal-btn-secondary" onClick={closeOfferModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
