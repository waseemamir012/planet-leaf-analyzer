// test-db.js – verifies MongoDB connection using env variables
require('dotenv').config({ path: require('path').join(__dirname, '.env') }); // Load .env from this directory
const mongoose = require('mongoose');

console.log('DEBUG: MONGODB_URI =', process.env.MONGODB_URI);

mongoose
  .connect(process.env.MONGODB_URI, { })
  .then(() => {
    console.log('✅ MongoDB connected');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
