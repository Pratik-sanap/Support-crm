// backend/routes/ticketRoutes.js
const express = require('express');
const router = express.Router();

const {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
} = require('../controllers/ticketController');

// Create ticket
router.post('/', createTicket);

// Get all tickets (with optional search & filter)
router.get('/', getAllTickets);

// Get ticket by ticketId
router.get('/:ticketId', getTicketById);

// Update ticket (status or notes)
router.put('/:ticketId', updateTicket);

module.exports = router;
