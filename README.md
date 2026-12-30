![Enquiry Desk](thumbnail.svg)

# Small Brand Enquiry Desk

A booking/enquiry page for small brands that lose work when customer messages scatter across DMs, comments and missed calls.

- **Live:** https://whoisumair.github.io/small-brand-enquiry-desk/
- One clear form with validation (name, email, service, budget, message)
- Dashboard listing every enquiry with a status you can update: `new → replied → booked`
- Status filter and live counts
- Sample data is clearly labelled and stored only in the visitor's browser

## Full-stack parts

| Piece | File |
|---|---|
| Frontend (form + dashboard) | `index.html`, `styles.css`, `app.js` |
| Shared validation logic | `app.js` (`validateEnquiry`) |
| Node.js API (no dependencies) | `server.js` — `GET/POST /api/enquiries` |
| Vercel serverless API | `api/enquiries.js` |

On GitHub Pages the form stores enquiries locally so the page works with no backend. Deployed on Vercel (or run with `node server.js`), the same form posts to the real API. For durable storage, swap the in-memory array for PostgreSQL, MongoDB or Firebase.

## Run and test

```bash
node server.js   # http://localhost:3000
node test.js     # validation unit tests
```

Built by [Umair Saeed](https://github.com/whoisumair) — full-stack developer (React, Node.js, Python, WordPress, SEO).
