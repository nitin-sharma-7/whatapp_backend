const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    message_id: { type: String, required: true, unique: true },
    wa_id: String,
    name: String,
    from: String,
    to: String,
    timestamp: Date,
    text: String,
    type: String,
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
    updatedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema, "processed_messages");
