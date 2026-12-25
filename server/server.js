require("dotenv").config();

const { createServer } = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDB = require("./config/db.js");
const initializeSocket = require("./socket/socket.js");
const { setIO } = require("./socket/socketInstance.js");

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        credentials: true
    }
});
setIO(io);
initializeSocket(io);

const startServer = async () => {
    await connectDB();

    server.listen(process.env.PORT || 5000, () => {
        console.log("Server running on port 5000");
    });
};

startServer();