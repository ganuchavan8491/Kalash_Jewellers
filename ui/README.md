# Kalash Jewellers UI

Frontend website for Kalash Jewellers, built with React and Vite.  
This project is designed as a clean, responsive, presentation-ready jewelry website with animated sections, product browsing, gallery showcase, reviews, videos, and inquiry flow.

## Project Overview

This UI includes:
- Brand-led home page with hero video and animated text
- Featured product showcase
- 3D rotating gallery section
- Customer reviews section
- Embedded video showcase section
- Quick inquiry form with toast feedback
- Product listing and product detail pages
- Contact page
- Sticky WhatsApp floating chat button
- Header and footer with social links and quick links

## Live App Flow

Main routes configured in the app:
- `/` - Home page
- `/products` - Product listing
- `/products/:slug` - Product detail
- `/contact` - Contact page
- `*` - Not found page

## Tech Stack

- React 18
- React Router 7
- Vite 6
- Tailwind CSS 4
- Lucide React
- Sonner (toast notifications)
- GSAP (via CDN in `index.html`)

## Key Frontend Features

- Responsive layout for mobile, tablet, and desktop
- Scroll-based animations and section reveals
- Typing animation in hero section
- Floating WhatsApp button for instant chat
- Theme context setup
- Reusable component-based architecture
- Dummy data based product and review rendering

## Project Structure

```text
src/
  app/
    App.jsx
    routes.jsx
    components/
      CursorEffect.jsx
      FloatingWhatsAppButton.jsx
      Footer.jsx
      GalleryShowcase.jsx
      Header.jsx
      HomeGallerySection.jsx
      Loader.jsx
      ProductCard.jsx
      ProtectedRoute.jsx
    context/
      ThemeContext.jsx
    data/
      categoryGallery.js
      dummy-data/
        products.js
        reviews.js
    layouts/
      MainLayout.jsx
    pages/
      ContactPage.jsx
      HomePage.jsx
      NotFoundPage.jsx
      ProductDetailPage.jsx
      ProductListPage.jsx
      ProfilePage.jsx
  styles/
    cursor.css
    fonts.css
    index.css
    tailwind.css
    theme.css
```

## Local Setup

Prerequisites:
- Node.js 16+ (recommended latest LTS)

Install and run:

```bash
npm install
npm run dev
```

Build production bundle:

```bash
npm run build
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build

## Notes

- Product and review content is currently sourced from local dummy data files.
- GSAP and ScrollTrigger are loaded through CDN in `index.html`.

## Designer Details

- Name: Ganesh Chavan
- Mobile: +91 7038158491
- Email: ganeshchvan688002@gmail.com
- GitHub: https://github.com/ganuchavan8491

## License

This project is for portfolio and presentation use.
