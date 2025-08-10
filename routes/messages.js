const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// 1. Get all chats grouped by wa_id
router.get("/chats", async (req, res) => {
  try {
    const latestMessages = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$wa_id",
          name: { $first: "$name" },
          lastMessage: { $first: "$text" },
          lastStatus: { $first: "$status" },
          lastTimestamp: { $first: "$timestamp" },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);
    res.json(latestMessages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get full conversation with a user
router.get("/messages/:wa_id", async (req, res) => {
  try {
    const messages = await Message.find({ wa_id: req.params.wa_id }).sort({
      timestamp: 1,
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Simulate sending a new message
router.post("/send-message", async (req, res) => {
  try {
    const { wa_id, name, text } = req.body;

    const message = new Message({
      message_id: `sim-${Date.now()}`,
      wa_id,
      name: name || "Anonymous",
      from: process.env.BUSINESS_NUMBER,
      to: wa_id,
      timestamp: new Date(),
      text,
      type: "text",
      status: "sent",
    });

    await message.save();
    res.status(201).json({ message: "Message stored successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
