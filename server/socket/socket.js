
const socketAuthMiddleware = require("../middleware/socketAuthMiddleware.js");
const Conversation = require("../models/Conversation.js");

const initializeSocket = (io) => {

    // Socket Authentication Middleware
    io.use(socketAuthMiddleware);

    // Socket Connection
    io.on("connection", (socket) => {

        console.log("User connected:", socket.user._id);

        // Join Conversation Room
        socket.on("joinConversation", async (conversationId) => {
            try {
                const conversation = await Conversation.findOne({
                    _id: conversationId,
                    participants: socket.user._id
                });

                if (!conversation) {
                    return;
                }

                socket.join(conversationId);

                console.log(
                    `${socket.user._id} joined room: ${conversationId}`
                );

            } catch (error) {
                console.log("Join conversation error:", error);
            }
        });

        // Socket Disconnection
        socket.on("disconnect", (reason) => {
            console.log("User disconnected:", socket.user._id);
            console.log("Disconnect reason:", reason);
        });

    });

};

module.exports = initializeSocket;
