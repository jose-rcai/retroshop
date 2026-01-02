# Retroshop - Retro Gaming E-commerce Frontend Implementation Plan

## Overview
Build a retro-styled e-commerce store for classic Nintendo consoles and games with full Supabase backend integration.

**Tech Stack:**
- React 19 + Vite
- Tailwind CSS (retro theme)
- React Router (4 pages + admin)
- Supabase (database, auth)
- Full authentication system

**Note:** Products are text-only (no images)

## Pages to Build
1. **Homepage** - Hero section + featured products + category cards
2. **Product Catalog** - Grid with filters (console/category) + search
3. **Product Detail** - Text-only product info + description + "Contact to Buy"
4. **Add Product** - Admin-only form for product details
5. **Login** - Authentication page
6. **404** - Not found page

## Implementation Phases

### Phase 1: Foundation Setup

**Install Dependencies:**
```bash
npm install react-router-dom @supabase/supabase-js lucide-react react-hook-form zod @hookform/resolvers react-hot-toast
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Configure Tailwind** - [tailwind.config.js](tailwind.config.js)
- Neon color palette (purple: #B026FF, cyan: #00F0FF, magenta: #FF10F0)
- Dark backgrounds (#0A0E27, #1A1F3A, #252A4A)
- Pixel fonts (Press Start 2P, VT323, Orbitron)
- Neon glow box-shadows
- Custom animations (flicker, scan, glitch)
- Grid background pattern

**Supabase Setup:**
- Create Supabase project
- Products table schema:
  - `id`, `name`, `description`, `price`, `stock`
  - `console` (NES/SNES/N64/GBC/GBA)
  - `category` (Console/Game/Accessory)
  - `condition`, `in_stock`
- Enable email/password auth
- Create `.env.local` with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

**Update index.html:**
- Add Google Fonts: Press Start 2P, VT323, Orbitron
- Update title to "Retroshop"

### Phase 2: Project Structure

Create folder structure:
```
src/
├── pages/                  # Page components
├── components/
│   ├── layout/            # Header, Footer, Layout
│   ├── products/          # ProductCard, ProductGrid, ProductForm, etc.
│   ├── filters/           # FilterBar, ConsoleFilter, CategoryFilter, SearchBar
│   ├── ui/               # Button, Input, Card, Badge, LoadingSpinner, Modal
│   └── auth/             # ProtectedRoute, AuthForm
├── services/             # supabase.js, productService.js, authService.js
├── hooks/                # useAuth, useProducts, useProductDetail, useFilters
├── context/              # AuthContext
└── utils/                # formatters.js, validators.js, constants.js
```

### Phase 3: Core Services & Context

**Critical Files:**

1. **[src/services/supabase.js](src/services/supabase.js)**
   - Initialize and export Supabase client

2. **[src/context/AuthContext.jsx](src/context/AuthContext.jsx)**
   - Manage user state, login/logout, auth status
   - Provide to entire app via context

3. **[src/services/productService.js](src/services/productService.js)**
   - getProducts (with filters/search)
   - getProductById
   - createProduct
   - updateProduct
   - deleteProduct

4. **[src/services/authService.js](src/services/authService.js)**
   - login, logout, getCurrentUser
   - signUp (if needed)

### Phase 4: Base UI Components (Retro Style)

Build reusable components with retro aesthetic:

**[src/components/ui/Button.jsx](src/components/ui/Button.jsx)**
- Variants: primary (neon purple), secondary (cyan), danger (magenta)
- Neon glow effect on hover
- Arcade button press animation
- Loading state

**[src/components/ui/Input.jsx](src/components/ui/Input.jsx)**
- Neon borders
- Focus glow effect
- Pixel-style corners

**[src/components/ui/Card.jsx](src/components/ui/Card.jsx)**
- Dark background with subtle border
- Optional CRT/scanline overlay
- Glow on hover

**[src/components/ui/Badge.jsx](src/components/ui/Badge.jsx)**
- Console badges (NES, SNES, N64, GBC, GBA)
- Category badges (Console, Game, Accessory)
- Condition badges
- Pixel-style design

**[src/components/ui/LoadingSpinner.jsx](src/components/ui/LoadingSpinner.jsx)**
- Retro pixel animation

**[src/components/ui/Modal.jsx](src/components/ui/Modal.jsx)**
- Overlay with retro styling
- For contact forms and confirmations

### Phase 5: Layout & Routing

**[src/components/layout/Header.jsx](src/components/layout/Header.jsx)**
- Logo with glow effect
- Navigation links (Home, Catalog)
- Login/Logout button (shows admin link when authenticated)

**[src/components/layout/Footer.jsx](src/components/layout/Footer.jsx)**
- Retro styling
- Links, copyright

**[src/components/layout/Layout.jsx](src/components/layout/Layout.jsx)**
- Wrapper with Header + Footer
- Grid background pattern
- Optional scanline overlay

**[src/App.jsx](src/App.jsx)**
- React Router setup with routes:
  - `/` → HomePage
  - `/catalog` → CatalogPage
  - `/product/:id` → ProductDetailPage
  - `/login` → LoginPage
  - `/admin/add-product` → AddProductPage (protected)
  - `*` → NotFoundPage

**[src/components/auth/ProtectedRoute.jsx](src/components/auth/ProtectedRoute.jsx)**
- Check if user is authenticated
- Redirect to login if not

### Phase 6: Authentication

**[src/pages/LoginPage.jsx](src/pages/LoginPage.jsx)**
- Email/password login form
- Retro styling with neon effects
- Redirect after successful login

**[src/components/auth/AuthForm.jsx](src/components/auth/AuthForm.jsx)**
- Reusable form component
- Form validation with react-hook-form + zod

**[src/hooks/useAuth.js](src/hooks/useAuth.js)**
- Hook to access auth context
- Returns user, login, logout functions

### Phase 7: Product Display

**[src/components/products/ProductCard.jsx](src/components/products/ProductCard.jsx)**
- Text-only: name, price, console badge, category badge
- Neon glow on hover
- Click navigates to detail page

**[src/components/products/ProductGrid.jsx](src/components/products/ProductGrid.jsx)**
- Responsive grid layout
- Loading skeletons
- Empty state message

**[src/hooks/useProducts.js](src/hooks/useProducts.js)**
- Fetch products from Supabase
- Apply filters (console, category, search)
- Loading and error states

**[src/pages/HomePage.jsx](src/pages/HomePage.jsx)**
- Hero section: "Your Portal to Gaming History"
- Featured products section
- Category cards for each console (NES, SNES, N64, GBC, GBA)
- CTA to browse catalog

**[src/components/products/FeaturedProducts.jsx](src/components/products/FeaturedProducts.jsx)**
- Display featured/highlighted products
- Carousel or grid layout

**[src/pages/CatalogPage.jsx](src/pages/CatalogPage.jsx)**
- FilterBar at top
- ProductGrid below
- Pagination if needed

### Phase 8: Filtering & Search

**[src/components/filters/FilterBar.jsx](src/components/filters/FilterBar.jsx)**
- Container for all filters
- Clear filters button
- Sticky positioning

**[src/components/filters/ConsoleFilter.jsx](src/components/filters/ConsoleFilter.jsx)**
- Buttons/checkboxes for NES, SNES, N64, GBC, GBA
- Multi-select

**[src/components/filters/CategoryFilter.jsx](src/components/filters/CategoryFilter.jsx)**
- Buttons for Console, Game, Accessory
- Multi-select

**[src/components/filters/SearchBar.jsx](src/components/filters/SearchBar.jsx)**
- Input with search icon
- Debounced search

**[src/hooks/useFilters.js](src/hooks/useFilters.js)**
- Manage filter state
- URL query params for persistence
- Combine console, category, search filters

### Phase 9: Product Details

**[src/pages/ProductDetailPage.jsx](src/pages/ProductDetailPage.jsx)**
- Text-only product display
- Product name, description, price, stock level
- Console, category, condition badges
- "Interested? Contact Us" button (opens email client or modal)
- Breadcrumb navigation
- Retro card styling with neon accents

**[src/hooks/useProductDetail.js](src/hooks/useProductDetail.js)**
- Fetch single product by ID
- Loading and error states

### Phase 10: Admin Product Management

**[src/pages/AddProductPage.jsx](src/pages/AddProductPage.jsx)**
- Protected with ProtectedRoute
- Form to add new product
- Success/error notifications

**[src/components/products/ProductForm.jsx](src/components/products/ProductForm.jsx)**
- Form fields: name, description, price, stock, console, category, condition
- Validation with react-hook-form + zod
- Retro form styling

**[src/utils/validators.js](src/utils/validators.js)**
- Zod schemas for product form validation

**[src/utils/constants.js](src/utils/constants.js)**
- Console options: ['NES', 'SNES', 'N64', 'GBC', 'GBA']
- Category options: ['Console', 'Game', 'Accessory']
- Condition options: ['New', 'Like New', 'Good', 'Fair', 'For Parts']

### Phase 11: Polish & Content

**[src/pages/NotFoundPage.jsx](src/pages/NotFoundPage.jsx)**
- Retro 404 design
- Link back to home

**CSS Enhancements in [src/index.css](src/index.css):**
- CRT scanline effect (`.crt-effect`)
- Pixel borders (`.pixel-border`)
- Glow text (`.glow-text`)
- Glitch animation for hero
- Grid background (`.retro-grid`)
- Arcade button effect (`.arcade-button`)

**Populate Sample Data:**
- Create 20-30 sample products via admin form
- Authentic retro game and console names and details
- Mix of NES, SNES, N64, Game Boy Color, Game Boy Advance products

**Responsive Design:**
- Mobile-first approach
- Filter bar → drawer on mobile
- Grid adjusts to screen size

**Performance:**
- Code splitting for routes
- Debounce search input

## Critical Files (Priority Order)

1. `src/services/supabase.js` - Foundation for all backend communication
2. `tailwind.config.js` - Defines entire retro visual identity
3. `src/context/AuthContext.jsx` - Required for auth throughout app
4. `src/services/productService.js` - Core business logic
5. `src/components/ui/Button.jsx` - Base UI pattern for other components
6. `src/App.jsx` - Routing setup
7. `src/pages/CatalogPage.jsx` - Main product browsing page
8. `src/components/products/ProductCard.jsx` - Most reused component

## Retro Design Features

**Colors:**
- Neon purple (#B026FF), cyan (#00F0FF), magenta (#FF10F0)
- Dark backgrounds (#0A0E27)

**Fonts:**
- Press Start 2P (pixel font for headings)
- VT323 (terminal font for body)
- Orbitron (futuristic accents)

**Effects:**
- Neon glow box-shadows
- CRT scanlines overlay
- Pixel-style borders
- Glitch animations
- Grid backgrounds
- Arcade button press
- Hover transformations

**Animations:**
- Flicker (CRT effect)
- Pulse (glowing elements)
- Glitch (hero text)
- Scan (scanline animation)

## Implementation Order

1. Foundation (dependencies, Tailwind, Supabase, structure)
2. Services & Context (Supabase client, auth, product services)
3. Base UI components (Button, Input, Card, Badge)
4. Layout & routing (Header, Footer, Layout, App routing)
5. Authentication (LoginPage, AuthForm, ProtectedRoute)
6. Product display (ProductCard, HomePage, CatalogPage)
7. Filters & search (FilterBar, console/category filters, SearchBar)
8. Product details (ProductDetailPage)
9. Admin (AddProductPage, ProductForm)
10. Polish (animations, 404, sample data, responsive, performance)

## Success Criteria

- ✅ All 4 main pages functional (Home, Catalog, Detail, Add Product)
- ✅ Full authentication with protected admin routes
- ✅ Product filtering by console and category
- ✅ Search functionality working
- ✅ Text-only product display with badges and retro styling
- ✅ Retro aesthetic with neon colors, pixel fonts, CRT effects
- ✅ Responsive design (mobile + desktop)
- ✅ Sample products with authentic retro game/console data
- ✅ "Contact to Buy" functionality (email or modal)
