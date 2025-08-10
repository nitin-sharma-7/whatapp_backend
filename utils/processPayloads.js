const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Message = require("../models/Message");

dotenv.config();

const PAYLOAD_DIR = path.join(__dirname, "../payloads");

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Connection error", err));

const isMessagePayload = (json) =>
  json?.metaData?.entry?.[0]?.changes?.[0]?.value?.messages !== undefined;

const isStatusPayload = (json) =>
  json?.metaData?.entry?.[0]?.changes?.[0]?.value?.statuses !== undefined;

const processFiles = async () => {
  const files = fs.readdirSync(PAYLOAD_DIR);

  for (const file of files) {
    const filePath = path.join(PAYLOAD_DIR, file);
    const data = fs.readFileSync(filePath, "utf-8");
    const json = JSON.parse(data);

    const entry = json.metaData.entry[0];
    const value = entry.changes[0].value;

    // 🎯 If it's a message payload
    if (isMessagePayload(json)) {
      for (const msg of value.messages) {
        const contact = value.contacts?.[0];
        const wa_id = contact?.wa_id;
        const name = contact?.profile?.name;

        const newMessage = new Message({
          message_id: msg.id,
          wa_id: wa_id || msg.from,
          name: name || "Unknown",
          from: msg.from,
          to:
            wa_id || msg.from === wa_id
              ? process.env.BUSINESS_NUMBER
              : undefined,
          timestamp: new Date(parseInt(msg.timestamp) * 1000),
          text: msg.text?.body || "",
          type: msg.type,
          status: "sent",
        });

        await newMessage.save();
        console.log(`✅ Inserted message: ${msg.id}`);
      }
    }

    // 🎯 If it's a status payload
    else if (isStatusPayload(json)) {
      for (const status of value.statuses) {
        const filter = {
          $or: [{ message_id: status.id }, { message_id: status.meta_msg_id }],
        };

        const update = {
          status: status.status,
          updatedAt: new Date(parseInt(status.timestamp) * 1000),
        };

        const result = await Message.findOneAndUpdate(filter, update, {
          new: true,
        });
        if (result) {
          console.log(
            `📝 Updated status for message: ${result.message_id} → ${status.status}`
          );
        } else {
          console.warn(`⚠️ No message found for status update: ${status.id}`);
        }
      }
    }
  }

  mongoose.connection.close();
};

processFiles();
