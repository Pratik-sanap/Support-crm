// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const ticketRoutes = require('./routes/ticketRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/tickets', ticketRoutes);

app.get('/', (req, res) => {
  res.send('Customer Support CRM Backend');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
