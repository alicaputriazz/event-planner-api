const Event = require("../models/Event");
const User = require("../models/User");
const EventInvite = require("../models/Event-Invite");

// mendapatkan SEMUA data Undangan berdasarkan yang lagi login
exports.getAllInviteMadeByUser = async (req, res) => {
  try {
    const invites = await EventInvite.findAll({
      include: [
        { model: Event, where: { created_by: req.user.id } },
        { model: User, as: "user" }, // guest info
      ],
    });
    res.json({
      data: invites,
      message: "Fetch all data Invite",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// mendapatkan SEMUA data Undangan berdasarkan yang lagi login berdasarkan id
exports.getInviteMadeById = async (req, res) => {
  try {
    const inviteId = req.params.id
    const invite = await EventInvite.findByPk(inviteId, {
      include: [
        { model: Event, where: { created_by: req.user.id } },
        { model: User, as: "guest" },
        { model: User, as: "creator" },
      ],
    });
    if (!invite) return res.status(404).json({ message: "Invitation Not Found" })
    
    if (invite.event.created_by !== req.user.id) return res.status(403).json({ error: "Unauthorized Action" })
    
    res.json({
      data: invite,
      message: "Fetch ID Invitation made by user "
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}


// mendapatkan SEMUA Undangan yang dibuat oleh user lain
exports.getAllInvitedEvent = async (req, res) => {
  try {
    const invites = await EventInvite.findAll({
      where: { guest_id: req.user.id },
      include: [
        { model: Event, as: "event" },
        { model: User, as: "guest" },
        { model: User, as: "creator" },
      ],
    });
    res.json({
      data: invites,
      message: "fetch all invited (as a guest)",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// membuat event invite
exports.createEventInvite = async (req, res) => {
  try {
    const { invitation_status, event_id, guest_id } = req.body;

    if (!event_id || !guest_id)
      return res.status(404).json({ message: "Event and User are required" });

    const event = await Event.findByPk(event_id);
    const guest = await User.findByPk(guest_id);

    if (!event && !guest)
      return res.status(404).json({ error: "Event and User are Not Found" });

    if (event.created_by !== req.user.id)
      return res.status(403).json({ error: "Unauthorized action" });

    if (guest_id === req.user.id)
      return res.status(403).json({
        error: "Kamu tidak bisa mengundang diri kamu sendiri di invitations",
      });

    const invites = await EventInvite.create({
      invitation_status: invitation_status || "pending",
      event_id,
      guest_id,
      created_by: req.user.id,
    });

    return res.status(201).json({
      data: invites,
      message: "Event Invited Created Successfully",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// mengubah event invite
exports.updateEventInviteAsGuest = async (req, res) => {
  try {
    const { invitation_status } = req.body;
    const inviteId = req.params.id;

    const invite = await EventInvite.findByPk(inviteId, {
      include: [{ model: Event, attributes: ["id", "created_by"] }],
    });
    if (!invite) return res.status(404).json({ error: "Invitation Not Found" });

    const isGuest = invite.guest_id === req.user.id;
    if (!isGuest) return res.status(403).json({ error: "Unauthorized action" });

    await invite.update({ invitation_status }, { where: { id: inviteId } });
    res.json({
      data: invite,
      message: "Status Invitations has been Changed",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteEventInvite = async (req, res) => {
  try {
    const invite_id = req.params.id;
    const invite = await EventInvite.findByPk(invite_id);

    if (invite.created_by !== req.user.id)
      return res.status(403).json({ error: "Unauthorized action" });

    if (!invite) return res.status(404).json({ error: "Invitation Not Found" });

    await invite.destroy();
    res.json({ message: "Invitation Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
