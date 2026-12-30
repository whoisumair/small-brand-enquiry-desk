'use strict';
// Minimal Node.js API for Enquiry Desk. No dependencies.
// Run: node server.js  →  http://localhost:3000
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { validateEnquiry } = require('./app.js');

const enquiries = [];
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

const server = http.createServer((req, res) => {
  if (req.url === '/api/enquiries' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(enquiries));
  }
  if (req.url === '/api/enquiries' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; if (body.length > 1e5) req.destroy(); });
    req.on('end', () => {
      let data;
      try { data = JSON.parse(body); } catch { data = {}; }
      const errors = validateEnquiry(data);
      if (errors.length) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ errors }));
      }
      const enquiry = { id: `e-${Date.now()}`, ...data, status: 'new', createdAt: Date.now() };
      enquiries.unshift(enquiry);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(enquiry));
    });
    return;
  }
  const file = req.url === '/' ? 'index.html' : req.url.slice(1);
  const filePath = path.join(__dirname, path.basename(file));
  fs.readFile(filePath, (err, content) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'text/plain' });
    res.end(content);
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log(`Enquiry Desk running at http://localhost:${process.env.PORT || 3000}`);
});
