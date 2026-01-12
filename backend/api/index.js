require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

// Connect to database (Vercel will cache this connection)
connectDB();

// Export the Express app as a serverless function
module.exports = app;
