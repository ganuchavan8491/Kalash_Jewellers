# Quick Setup Guide

## Prerequisites

Before starting, ensure you have:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **Django Backend** running at http://127.0.0.1:8000
   - Make sure all backend APIs are accessible
   - Test with: `curl http://127.0.0.1:8000/api/categories/`

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React, React Router
- Axios for API calls
- Tailwind CSS for styling
- Lucide React for icons
- And more...

### 2. Configure API URL (Optional)

If your backend is running on a different URL:

```bash
cp .env.example .env
```

Then edit `.env` and update:
```
VITE_API_BASE_URL=http://your-backend-url/api
```

### 3. Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

## First Time Usage

### 1. Create an Account

1. Navigate to http://localhost:5173
2. Click "Register" in the header
3. Fill in the registration form:
   - Username (required)
   - Email (required)
   - Password (min 8 characters)
   - Confirm Password
   - First Name (optional)
   - Last Name (optional)
4. Click "Register"

### 2. Login

1. After registration, you'll be redirected to login
2. Enter your username and password
3. Click "Login"

### 3. Browse Products

1. Click "Shop Now" or "All Jewellery"
2. Use filters on the left sidebar:
   - Category (Rings, Necklaces, etc.)
   - Price Range
3. Sort products using the dropdown
4. Use search bar to find specific items

### 4. Add to Cart

1. Click on any product to view details
2. Adjust quantity if needed
3. Click "Add to Cart"
4. View cart by clicking the cart icon in header

### 5. Place an Order

1. Go to Cart
2. Click "Proceed to Checkout"
3. Enter shipping address
4. Choose payment method (COD or Online)
5. Click "Place Order"

### 6. View Orders

1. Click on your username in header
2. Select "Orders" from dropdown
3. View all your orders with status

## Features to Try

✅ **Theme Toggle**: Click sun/moon icon to switch between light and dark mode
✅ **Wishlist**: Click heart icon on any product to save it
✅ **Search**: Use the search bar to find products
✅ **Filters**: Filter by category and price range
✅ **Profile**: Update your personal information
✅ **Responsive**: Try resizing your browser window

## Common Issues

### Backend Connection Error

**Problem**: "Failed to fetch products" or "Network Error"

**Solution**:
1. Verify Django backend is running: `curl http://127.0.0.1:8000/api/`
2. Check if CORS is configured in Django backend
3. Verify the API URL in `.env` or `src/app/services/api.ts`

### Login Failed

**Problem**: "Login failed. Please check your credentials"

**Solution**:
1. Ensure you registered the account first
2. Check username and password are correct
3. Check Django backend logs for errors

### Page Not Loading

**Problem**: Blank page or loading spinner

**Solution**:
1. Check browser console for errors (F12)
2. Verify all dependencies are installed: `npm install`
3. Clear browser cache and reload

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure Overview

```
src/
├── app/
│   ├── components/     # Reusable UI components
│   ├── context/        # React Context providers
│   ├── layouts/        # Page layouts
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── App.tsx         # Main app component
│   └── routes.tsx      # Route configuration
├── styles/             # CSS files
```

## API Endpoints Used

The frontend connects to these backend endpoints:

- **Public**: `/categories/`, `/products/`, `/products/<slug>/`
- **Auth**: `/auth/register/`, `/auth/login/`, `/auth/profile/`
- **Cart**: `/cart/`, `/cart/add/`, `/cart/remove/`
- **Wishlist**: `/wishlist/`, `/wishlist/add/`, `/wishlist/remove/`
- **Orders**: `/order/place/`, `/orders/`

## Need Help?

If you encounter any issues:

1. Check the browser console (F12) for errors
2. Check Django backend logs
3. Verify all dependencies are installed
4. Make sure backend is running and accessible
5. Review the README.md for detailed documentation

## Next Steps

After getting familiar with the basic features:

1. Try adding multiple items to cart
2. Explore different product categories
3. Test the wishlist feature
4. Place multiple orders
5. Update your profile information
6. Switch between light and dark themes

Happy Shopping! 🛍️✨
