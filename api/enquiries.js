'use strict';
// Vercel serverless version of the Enquiry Desk API.
// Deploy this repo on Vercel and POST /api/enquiries works with no extra setup.
// For durable storage, swap the in-memory array for Postgres/MongoDB/Firebase.
const { validateEnquiry } = require('../app.js');

const enquiries = [];

module.exports = (req, res) => {
  if (req.method === 'GET') return res.status(200).json(enquiries);
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const data = req.body || {};
  const errors = validateEnquiry(data);
  if (errors.length) return res.status(400).json({ errors });

  const enquiry = { id: `e-${Date.now()}`, ...data, status: 'new', createdAt: Date.now() };
  enquiries.unshift(enquiry);
  return res.status(201).json(enquiry);
};
