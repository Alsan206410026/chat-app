const jwt = require("jsonwebtoken");
const User = require("../models/User.js");
const cookie = require("cookie");

const socketAuthMiddleware = async (socket, next) => {
    try {
        const cookies = cookie.parse(
            socket.handshake.headers.cookie || ""
        );

        const token = cookies.token;

        if (!token) {
            return next(new Error("Authentication failed"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return next(new Error("Authentication failed"));
        }

        socket.user = user;

        next();

    } catch (error) {
        console.log("Socket authentication error:", error.message);
        next(new Error("Authentication failed"));
    }
};

module.exports = socketAuthMiddleware;