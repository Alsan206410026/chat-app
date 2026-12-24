require("dotenv").config();

const { createServer } = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDB = require("./config/db.js");

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const startServer = async () => {
    await connectDB();

    server.listen(process.env.PORT || 5000, () => {
        console.log("Server running on port 5000");
    });
};

startServer();