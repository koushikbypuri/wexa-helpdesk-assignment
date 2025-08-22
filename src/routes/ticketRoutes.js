const express = require("express");
const Ticket = require("../models/Ticket");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create Ticket (User)
router.post("/", auth, async (req, res) => {
  try {
    const { title, description } = req.body;
    const ticket = await Ticket.create({
      title,
      description,
      createdBy: req.user.id,
    });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get My Tickets
router.get("/my", auth, async (req, res) => {
  const tickets = await Ticket.find({ createdBy: req.user.id });
  res.json(tickets);
});

// Assign Ticket (Admin only)
router.put("/assign/:id", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

  const { assignedTo } = req.body;
  const ticket = await Ticket.findByIdAndUpdate(
    req.params.id,
    { assignedTo },
    { new: true }
  );
  res.json(ticket);
});

// Update Status (Admin or Assigned Agent)
router.put("/status/:id", auth, async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Not found" });

  if (req.user.role !== "admin" && ticket.assignedTo.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  ticket.status = req.body.status;
  await ticket.save();
  res.json(ticket);
});

module.exports = router;
