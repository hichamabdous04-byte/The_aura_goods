The Aura Goods - Static prototype
Files included:
- index.html (home)
- category.html (category listing, supports ?cat=wallets|watches|accessories and pagination)
- product.html (product detail, pass id via ?id=category-# )
- cart.html (cart)
- checkout.html (buyer info form)
- admin.html (view/export orders stored in localStorage)
- styles.css
- app.js

Notes:
- Products are auto-generated (60 per category) on first load and stored in localStorage.
- Product images use picsum.photos placeholders.
- Orders are stored in browser localStorage (aura_orders). Use admin.html to export CSV.
- To deploy: upload files to any static host (Netlify, Vercel, GitHub Pages).
- For production use (real orders/payments), integrate a backend or a service like Snipcart, Shopify Buy SDK, or WooCommerce.

Enjoy! — Designed as requested (bilingual FR/AR, modern/classic/luxury theme)
