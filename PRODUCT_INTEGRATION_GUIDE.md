# Jewelry Website Product Integration Guide

## Overview
The entire website has been restructured to use a centralized product data service that makes the frontend a ready-to-use template for backend integration. All product information is now managed through a single source of truth.

## Architecture

### Product Data Structure
Every product follows this standardized jewelry schema:

```javascript
{
  id: string,                    // Unique identifier (e.g., "RING-001")
  name: string,                  // Product name
  category: string,              // 'rings' | 'earrings' | 'pendants' | 'chains'
  
  // PRICING
  price: number,                 // Sale price in paise (e.g., 29900 = ₹299)
  originalPrice: number,         // Original price in paise
  discount: string,              // Calculated discount (e.g., "50% OFF")
  
  // JEWELRY-SPECIFIC FIELDS
  weight: number,                // Weight in grams (e.g., 2.8)
  material: string,              // Material type (e.g., "18K Gold-Plated Sterling Silver")
  purity: string,                // Purity level (e.g., "18K", "22K", "14K")
  gemstone: string,              // Gemstone info (e.g., "Lab-Grown Diamond (VVS1)", "None")
  hallmark: string,              // Hallmark info (e.g., "BIS Hallmarked", "Indian Hallmark")
  size: string,                  // Size info (e.g., "Adjustable", "45cm", "Free Size")
  
  // PRESENTATION
  tag: string,                   // Badge tag (BEST SELLER, NEW, TRENDING, POPULAR, PREMIUM, LIMITED)
  image: string,                 // Primary product image URL
  images: string[],              // Array of all product images
  description: string,           // Product description
  
  // METADATA
  rating: number,                // Rating 0-5
  reviews: number,               // Number of reviews
  stock: number,                 // Stock quantity
  details: [                      // Additional spec details
    { label: string, value: string }
  ]
}
```

## Key Components

### 1. **productsService.js** (NEW)
**Location:** `src/services/productsService.js`

Contains all jewelry product data organized by category with helper functions:
- `ringsProducts` - Array of ring products (8 items)
- `earringsProducts` - Array of earring products (6 items)
- `pendantsProducts` - Array of pendant products (6 items)
- `chainsProducts` - Array of chain products (5 items)

**Helper Functions:**
- `getAllProducts()` - Returns all products from all categories
- `getProductsByCategory(category)` - Returns products for a specific category
- `getProductById(productId)` - Returns a single product by ID
- `formatPrice(paise)` - Converts paise (integer) to ₹ formatted string

**Backend Integration:**
When API is ready, replace static arrays with API calls:
```javascript
export const getAllProducts = async () => {
  const response = await fetch('/api/products');
  return response.json();
};
```

### 2. **Updated Admin Dashboard**
**Location:** `src/pages/AdminDashboard.jsx`

Now includes comprehensive product management with ALL jewelry fields:
- Product name and ID
- Category selection
- Pricing (sale & original)
- **Jewelry-specific fields:** Weight (grams), material, purity, gemstone, hallmark, size
- Product description and image URL
- Stock management
- Badge/tag selection

**Features:**
- Displays all products from the service with jewelry details visible
- Products organized by category
- Shows weight, material, price, and stock for each product
- Ready to connect to backend API for CRUD operations

### 3. **Product Pages (Updated)**
All product listing pages now use the centralized service:

- **RingsPage** - `src/pages/RingsPage.jsx`
- **EarringsPage** - `src/pages/EarringsPage.jsx`
- **PendantsPage** - `src/pages/PendantsPage.jsx`
- **ChainsPage** - `src/pages/ChainsPage.jsx`

**Changes:**
- Import products from `productsService.js`
- Use `formatPrice()` for all price displays
- Display weight and material for each product
- Show discount percentage dynamically from data

### 4. **HomePage (Updated)**
**Location:** `src/pages/HomePage.jsx`

- Displays featured products (BEST SELLER, NEW, TRENDING, POPULAR)
- Uses products from service with proper jewelry details
- Shows weight, material, and formatted prices

### 5. **ProductDetailPage (Updated)**
**Location:** `src/pages/ProductDetailPage.jsx`

- Fetches product from service (defaults to BEST SELLER if no route param)
- Displays all jewelry specifications
- Shows recommendations from similar products
- Uses `formatPrice()` for all pricing
- Ready for dynamic routing with product IDs

## Current Product Data

### Rings (8 products)
- Heart Name Ring (2.8g, 18K Gold-Plated)
- Open Band Ring (3.2g, 18K Gold-Plated)
- Infinity Name Ring (2.5g, 18K Gold-Plated)
- Diamond Cut Ring (4.1g, 22K Gold, Lab Diamond)
- Butterfly Name Ring (2.1g, 18K Gold-Plated)
- Couple Name Ring (5.0g, 18K Gold-Plated, Pair)
- Sophia Script Ring (2.4g, 18K Gold-Plated)
- Floral Name Ring (3.5g, 18K Gold-Plated)

### Earrings (6 products)
- 14K Hallmark Diamond Stud (1.2g, 14K Solid Gold)
- Pearl Drop Earrings (2.1g, 18K Gold-Plated)
- Gold Hoop Classic (3.8g, 22K Gold)
- Diamond Huggies (1.8g, 14K Solid Gold)
- Rose Gold Studs (1.5g, 18K Rose Gold-Plated)
- Gold Hoop Earrings (2.2g, 18K Gold-Plated)

### Pendants (6 products)
- Cursive Name Necklace (2.5g, 18K Gold-Plated)
- Rose Gold Pendant (3.1g, 18K Rose Gold-Plated)
- Diamond Pendant (2.8g, 18K Solid Gold)
- Mangalsutra Style Pendant (4.2g, 22K Gold)
- Heart Locket Pendant (2.9g, 18K Gold-Plated)
- Cross Pendant (2.6g, 18K Gold-Plated)

### Chains (5 products)
- Mangalsutra Chain (5.8g, 22K Gold)
- Box Link Chain (2.4g, 18K Gold-Plated)
- Curb Chain (3.2g, 18K Gold-Plated)
- Snake Chain (2.8g, 18K Gold-Plated)
- Rope Chain Gold (4.1g, 22K Gold)

## Backend Integration Roadmap

### Phase 1: Connect to Backend
1. Update `productsService.js` to fetch from API endpoints instead of static data
2. Replace array-based storage with database queries
3. Implement error handling and loading states

### Phase 2: Admin Dashboard Backend
1. Connect "Add Product" form to POST endpoint
2. Connect product list to fetch live data
3. Implement edit and delete operations
4. Add image upload functionality

### Phase 3: Dynamic Routing
1. Update product detail page to use URL params
2. Implement product search and filtering
3. Connect to recommendation engine

## API Endpoint Suggestions

```
GET    /api/products                  # Get all products
GET    /api/products/:id              # Get single product
GET    /api/products/category/:cat    # Get by category
POST   /api/products                  # Add product (Admin)
PUT    /api/products/:id              # Update product (Admin)
DELETE /api/products/:id              # Delete product (Admin)

POST   /api/products/bulk             # Bulk upload
```

## Frontend Ready

The entire frontend is now a **ready-to-use template** for your backend:

✅ All pages import from centralized service
✅ All prices formatted consistently
✅ All jewelry fields standardized
✅ Admin dashboard ready for product management
✅ Product details properly displayed
✅ Price/weight/material visible on all pages
✅ No hardcoded product data in components
✅ Service functions ready for API replacement

## Making Changes

### To Add a New Product
Add to appropriate array in `productsService.js`:

```javascript
{
  id: "RING-009",
  name: "Your Ring Name",
  category: "rings",
  tag: "NEW",
  price: 29900,              // in paise
  originalPrice: 59900,
  weight: 2.5,               // in grams
  material: "18K Gold-Plated Sterling Silver",
  purity: "18K",
  gemstone: "None",
  hallmark: "Indian Hallmark",
  size: "Adjustable",
  description: "Your description...",
  image: "https://image-url",
  images: ["https://img1", "https://img2"],
  rating: 4.7,
  reviews: 120,
  stock: 50,
  discount: "50% OFF",
  details: [
    { label: "Material", value: "18K Gold-Plated Sterling Silver" },
    // ... more details
  ]
}
```

### To Update Prices
Edit `price` and `originalPrice` fields in product objects in `productsService.js`

### To Change Materials
Update `material` and `purity` fields

## Notes

- All products currently have static images from Unsplash
- Replace image URLs with actual product images when available
- The service is structured for easy API integration
- No breaking changes when moving to backend APIs
- Admin dashboard is a full product management interface

## File Structure

```
src/
├── services/
│   └── productsService.js          ← Core product data & helpers
├── pages/
│   ├── AdminDashboard.jsx          ← Product management UI
│   ├── HomePage.jsx                ← Featured products
│   ├── RingsPage.jsx               ← Rings listing
│   ├── EarringsPage.jsx            ← Earrings listing
│   ├── PendantsPage.jsx            ← Pendants listing
│   ├── ChainsPage.jsx              ← Chains listing
│   └── ProductDetailPage.jsx       ← Product details
└── ...
```

---

**Last Updated:** May 28, 2026
**Status:** Frontend Ready for Backend Integration
