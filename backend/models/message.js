// backend/models/message.js
const mongoose = require('mongoose');

// Define a schema for the individual message object
const singleMessageSchema = new mongoose.Schema({
  from: String,
  id: { type: String, unique: true },
  timestamp: String,
  text: {
    body: String,
  },
  type: String,
  status: { type: String, default: 'sent' }, // sent, delivered, read
}, {_id: false}); // _id: false prevents Mongoose from creating an _id for each sub-document

const conversationSchema = new mongoose.Schema({
  wa_id: String,
  name: String,
  messages: [singleMessageSchema], // Use the new sub-schema here
});

// To prevent storing duplicate messages within a conversation
conversationSchema.index({ "wa_id": 1, "messages.id": 1 }, { unique: true });

const Message = mongoose.model('processed_messages', conversationSchema);

module.exports = Message;
