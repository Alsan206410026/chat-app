const socketAuthMiddleware = require("../middleware/socketAuthMiddleware.js");
const Conversation = require("../models/Conversation.js");

const initializeSocket = (io) => {

    // Socket Authentication Middleware
    io.use(socketAuthMiddleware);

    // Socket Connection
    io.on("connection", (socket) => {

        console.log(`User connected: ${socket.user._id}`);

        // Join Conversation Room
        socket.on("joinConversation", async (conversationId, callback) => {

            try {

                // Find Conversation and Check User
                const conversation = await Conversation.findOne({
                    _id: conversationId,
                    participants: socket.user._id
                });

                if (!conversation) {

                    console.log(`User ${socket.user._id} tried to join non-existent conversation: ${conversationId}`);

                    if (callback) {
                        callback({
                            success: false,
                            message: "Conversation not found"
                        });
                    }

                    return;
                }

                // Convert Conversation ID to String
                const roomId = conversation._id.toString();

                // Join Room
                await socket.join(roomId);
                console.log(`User ${socket.user._id} joined conversation room: ${roomId}`);

                // Send Confirmation
                if (callback) {
                    callback({
                        success: true,
                        message: "Joined conversation room",
                        conversationId: roomId
                    });
                }

            } catch (error) {

                console.log(`User ${socket.user._id} failed to join conversation: ${error}`);

                if (callback) {
                    callback({
                        success: false,
                        message: "Failed to join conversation"
                    });
                }

            }

        });


        // Socket Disconnection
        socket.on("disconnect", (reason) => {

            console.log(`User ${socket.user._id} disconnected: ${reason}`);

        });

    });

};

module.exports = initializeSocket;