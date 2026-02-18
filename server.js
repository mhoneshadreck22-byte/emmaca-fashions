const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Serve static site
app.use(express.static(path.join(__dirname)));

// Simple products data
const products = require('./data/products.json');

app.get('/api/products', (req, res) => {
  res.json(products.map(p => ({ slug: p.slug, title: p.title, price: p.price, image: p.image })));
});

app.get('/api/products/:slug', (req, res) => {
  const slug = req.params.slug;
  const p = products.find(x => x.slug === slug);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

app.listen(port, () => {
  console.log(`Emmaca Fashion server running at http://localhost:${port}`);
});
