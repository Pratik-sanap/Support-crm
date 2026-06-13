// utils/generateTicketId.js
const Ticket = require('../models/Ticket');

/**
 * Generates a new ticket ID in the format TKT-001, TKT-002, ...
 * It counts existing tickets and increments the count.
 * This simple approach is fine for a demo project.
 */
const generateTicketId = async () => {
  try {
    const count = await Ticket.countDocuments();
    const nextId = count + 1;
    return `TKT-${String(nextId).padStart(3, '0')}`;
  } catch (err) {
    console.error('Error generating ticket ID:', err);
    // fallback to a random ID if DB fails
    return `TKT-${Date.now()}`;
  }
};

module.exports = generateTicketId;
