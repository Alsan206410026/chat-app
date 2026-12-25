
const Message = require("../models/Message.js");
const Conversation = require("../models/Conversation.js");
const { getIO } = require("../socket/socketInstance.js");

// Send Message
const sendMessage = async (req, res) => {
    try {
        const { receiver, message } = req.body;

        const io = getIO();

        // Find existing conversation
        let conversation = await Conversation.findOne({
            participants: {
                $all: [req.user._id, receiver],
                $size: 2
            }
        });

        // Create conversation if it doesn't exist
        if (!conversation) {
            conversation = await Conversation.create({
                participants: [req.user._id, receiver]
            });
        }

        // Save message inside conversation
        const newMessage = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            message
        });

        // Emit new message to conversation room
        io.to(conversation._id.toString()).emit("newMessage", newMessage);

        res.status(201).json({
            message: "Message sent successfully",
            conversationId: conversation._id,
            newMessage
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// Get Messages
const getMessages = async (req, res) => {
    try {
        const { userId } = req.params;

        // Find conversation between logged-in user and selected user
        const conversation = await Conversation.findOne({
            participants: {
                $all: [req.user._id, userId],
                $size: 2
            }
        });

        // If conversation doesn't exist
        if (!conversation) {
            return res.status(200).json({
                messages: [],
                conversationId: null,
                totalMessages: 0
            });
        }

        // Get all messages from that conversation
        const messages = await Message.find({
            conversation: conversation._id
        }).sort({ createdAt: 1 });

        // Get total messages count
        const totalMessages = await Message.countDocuments({
            conversation: conversation._id
        });

        res.status(200).json({
            messages,
            conversationId: conversation._id,
            totalMessages
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    sendMessage,
    getMessages
};
