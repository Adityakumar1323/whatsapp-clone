// backend/processWebhooks.js
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Message = require('./models/message');

// MongoDB Connection
const MONGO_URI = 'mongodb+srv://aditya:12345@cluster0.n8yknf4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

const processWebhooks = async () => {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

    const dataPath = path.join(__dirname, 'webhook_data');
    const files = fs.readdirSync(dataPath);

    for (const file of files) {
        const filePath = path.join(dataPath, file);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        const { entry } = data.metaData;

        if (entry && entry[0].changes[0].value.messages) {
            const { contacts, messages } = entry[0].changes[0].value;
            const user = contacts[0];
            const message = messages[0];

            let conversation = await Message.findOne({ wa_id: user.wa_id });

            if (conversation) {
                // Avoid adding duplicate messages
                if (!conversation.messages.some(m => m.id === message.id)) {
                    conversation.messages.push({ ...message, status: 'sent' });
                    await conversation.save();
                }
            } else {
                await Message.create({
                    wa_id: user.wa_id,
                    name: user.profile.name,
                    messages: [{ ...message, status: 'sent' }],
                });
            }
        } else if (entry && entry[0].changes[0].value.statuses) {
            const { statuses } = entry[0].changes[0].value;
            const statusUpdate = statuses[0];

            await Message.updateOne(
                { 'messages.id': statusUpdate.id },
                { $set: { 'messages.$.status': statusUpdate.status } }
            );
        }
    }
    console.log('Webhook data processed and inserted into database.');
    mongoose.connection.close();
};

processWebhooks();
