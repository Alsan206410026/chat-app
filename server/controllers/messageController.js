const Message = require("../models/Message.js");
const Conversation = require("../models/Conversation.js");
const { getIO } = require("../socket/socketInstance.js");


// Send Message
const sendMessage = async (req, res) => {

    try {

        const { receiver, message } = req.body;

        const io = getIO();

        // Find Existing Conversation
        let conversation = await Conversation.findOne({
            participants: {
                $all: [req.user._id, receiver],
                $size: 2
            }
        });

        // Create Conversation If It Does Not Exist
        if (!conversation) {
            conversation = await Conversation.create({
                participants: [req.user._id, receiver]
            });
        }

        // Save Message
        const newMessage = await Message.create({
            conversation: conversation._id,
            sender: req.user._id,
            message
        });

        // Get Conversation Room ID
        const roomId = conversation._id.toString();

        // Emit New Message
        io.to(roomId).emit("newMessage", newMessage);

        res.status(201).json({
            message: "Message sent successfully",
            conversationId: conversation._id,
            newMessage
        });

    } catch (error) {

        console.log("Send message error:", error);

        res.status(500).json({
            message: "Internal server error"
        });

    }

};


// Get Messages
const getMessages = async (req, res) => {

    try {

        const { userId } = req.params;

        // Find Conversation
        const conversation = await Conversation.findOne({
            participants: {
                $all: [req.user._id, userId],
                $size: 2
            }
        });

        if (!conversation) {
            return res.status(200).json({
                messages: [],
                conversationId: null,
                totalMessages: 0
            });
        }

        // Get Messages
        const messages = await Message.find({
            conversation: conversation._id
        }).sort({ createdAt: 1 });

        // Get Total Messages
        const totalMessages = await Message.countDocuments({
            conversation: conversation._id
        });

        res.status(200).json({
            messages,
            conversationId: conversation._id,
            totalMessages
        });

    } catch (error) {

        console.log("Get messages error:", error);

        res.status(500).json({
            message: "Internal server error"
        });

    }

};


module.exports = {
    sendMessage,
    getMessages
};