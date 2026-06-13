// backend/controllers/ticketController.js
const Ticket = require('../models/Ticket');
const generateTicketId = require('../utils/generateTicketId');

// @desc   Create a new ticket
// @route  POST /api/tickets
// @access Public
exports.createTicket = async (req, res) => {
  try {
    const { name, email, subject, description } = req.body;
    const ticketId = await generateTicketId();
    const ticket = await Ticket.create({
      ticketId,
      name,
      email,
      subject,
      description,
    });
    res.status(201).json(ticket);
  } catch (err) {
    console.error('Create ticket error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc   Get all tickets (with optional search & filter)
// @route  GET /api/tickets
// @access Public
exports.getAllTickets = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [
        { ticketId: regex },
        { name: regex },
        { email: regex },
      ];
    }
    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    console.error('Get tickets error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc   Get single ticket by ID
// @route  GET /api/tickets/:ticketId
// @access Public
exports.getTicketById = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const ticket = await Ticket.findOne({ ticketId });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    console.error('Get ticket error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc   Update ticket (status or notes)
// @route  PUT /api/tickets/:ticketId
// @access Public
exports.updateTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const updates = {};
    if (req.body.status) updates.status = req.body.status;
    if (req.body.notes !== undefined) updates.notes = req.body.notes;
    const ticket = await Ticket.findOneAndUpdate({ ticketId }, updates, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    console.error('Update ticket error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
