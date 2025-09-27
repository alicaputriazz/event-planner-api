const Event = require("../models/Event");
const User = require("../models/User");

// get all event made by user
exports.getAllEventMadeByUser = async (req, res) => {
  try {
    const events = await Event.findAll({
      where: { created_by: req.user.id },
    });

    if (!events || events.length === 0)
      return res.status(404).json({ error: "No Events Found" });

    res.json({
      data: events,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// get event user by id
exports.getEventUserById = async (req, res) => {
  try {
    const eventId = req.params.id;
    const events = await Event.findByPk(eventId, {
      where: { created_by: req.user.id },
    });

    if (!events) return res.status(404).json({ error: "Event Not Found" });

    if (events.created_by !== req.user.id)
      return res.status(403).json({ error: "Unauthorized action" });

    res.json({
      data: events,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// create event
exports.createEvent = async (req, res) => {
  try {
    const { title, description, location, date } = req.body;
    const event = await Event.create({
      title,
      description,
      location,
      date,
      created_by: req.user.id,
    });
    return res.status(201).json({
      data: event,
      message: "Event Created Successfully",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update Event
exports.updateEvent = async (req, res) => {
  try {
    const { title, description, location, date } = req.body;
    const event = await Event.findByPk(req.params.id);
    if (!event) res.status(404).json({ error: "Event Not Found " });

    if (event.created_by !== req.user.id)
      return res.status(403).json({ error: "Unauthorized action" });

    await event.update({
      title,
      description,
      location,
      date,
    });
    res.json({ data: event, message: "Data Has Been Changed" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// delete event
exports.deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findByPk(eventId);

    if (!event) return res.status(404).json({ error: "Event Not Found " });

    if (event.created_by !== req.user.id)
      return res.status(403).json({ error: "Unauthorized action" });

    await event.destroy();
    res.json({ message: "Event Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
