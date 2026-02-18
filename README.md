# emmaca-fashions

Website
-------

A simple, responsive static site for Emmaca Fashion was added to this repository.

Files added:

- [index.html](index.html)
- [styles.css](styles.css)
- [script.js](script.js)

To view the site locally, open `index.html` in your browser or run a simple HTTP server from the repository root, for example:

```bash
# Python 3
python3 -m http.server 8000

# then open http://localhost:8000 in your browser
```

The contact form is a demo and does not send messages—it's client-side only.

Products
--------

Three product pages were added under the `products/` folder:

- `products/product-evening-elegance.html`
- `products/product-everyday-chic.html`
- `products/product-accessories.html`

Each product page includes images (sourced from Unsplash), pricing, details, and an "Add to cart" demo button that shows a simple alert.

Backend/API
-----------

A minimal Node.js + Express backend was added to serve product data and static files. It exposes:

- `GET /api/products` — list of products (slug, title, price, image)
- `GET /api/products/:slug` — full product details by slug

To run the server locally:

```bash
npm install
npm start
# Then open http://localhost:3000
```

The static site and API run from the same server so product pages load their content dynamically.

GitHub Pages deployment
-----------------------

You can host the static site on GitHub Pages. This repository includes a GitHub Actions workflow that publishes the repository root to the `gh-pages` branch whenever you push to `main`.

Steps:

1. Ensure the repository is pushed to GitHub at `mhoneshadreck22-byte/emmaca-fashions`.
2. Optionally update the Pages URL in repository settings after the first deploy.
3. Push to `main` — the action will run and deploy site content. The site will be available at `https://<your-github-username>.github.io/<repository>/`.

Notes:
- The product pages can load data from the API if you run a backend, but they also fall back to `data/products.json` so the site works entirely on GitHub Pages without a server.
- The backend (`server.js`) and API remain in the repo if you prefer to deploy the API to a separate host (e.g., Render) and point the product pages at `/api/...`.