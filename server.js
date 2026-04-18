const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Security headers (relaxed for inline styles/scripts)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// Gzip compression for performance
app.use(compression());

// Cache static assets for 1 year in production
const cacheControl = process.env.NODE_ENV === 'production' 
  ? { maxAge: '1y', immutable: true } 
  : { maxAge: '0' };

// Serve static files
app.use(express.static(path.join(__dirname, 'public'), cacheControl));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`💖 Birthday website running at http://localhost:${PORT}`);
});
