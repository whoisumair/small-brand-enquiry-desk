const assert = require('node:assert');
const { validateEnquiry } = require('./app.js');

assert.deepStrictEqual(
  validateEnquiry({ name: 'Sara Khan', email: 'sara@example.com', message: 'I need a landing page for my shop.' }),
  []
);
assert.ok(validateEnquiry({ name: '', email: 'bad', message: 'hi' }).length === 3);
assert.ok(validateEnquiry({ name: 'Sara', email: 'sara@example.com', message: 'short' }).length === 1);

console.log('All enquiry validation tests passed.');
