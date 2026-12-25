const Connection = require("../models/Connection.js");

// Send Friend Request
const sendRequest = async (req, res) => {
    const sender = req.user._id;
    const receiver = req.params.userId;

    try {
        if (sender.toString() === receiver) {
            return res.status(400).json({
                message: "You cannot send request to yourself"
            });
        }

        const existingRequest = await Connection.findOne({
            $or: [
                { sender, receiver },
                { sender: receiver, receiver: sender }
            ]
        });

        if (existingRequest) {
            return res.status(400).json({
                message: "Connection already exists"
            });
        }

        const connection = new Connection({
            sender,
            receiver
        });

        await connection.save();

        res.status(201).json({
            message: "Friend request sent successfully",
            connection
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// Get Friend Requests
const getRequests = async (req, res) => {
    try {
        const requests = await Connection.find({
            receiver: req.user._id,
            status: "pending"
        }).populate("sender", "name email");

        res.status(200).json({
            requests
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Accept Friend Request
const acceptRequest = async (req, res) => {
    try {
        const request = await Connection.findOne({
            _id: req.params.id,
            receiver: req.user._id,
            status: "pending"
        });

        if (!request) {
            return res.status(404).json({
                message: "Friend request not found"
            });
        }

        request.status = "accepted";
        await request.save();

        res.status(200).json({
            message: "Friend request accepted"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


//reject Friend Request
const rejectRequest = async (req, res) => {
    try {
        const request = await Connection.findOne({
            _id: req.params.id,
            receiver: req.user._id,
            status: "pending"
        });

        if (!request) {
            return res.status(404).json({
                message: "Friend request not found"
            });
        }

        await request.deleteOne();

        res.status(200).json({
            message: "Friend request rejected"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Unfriend
const unfriend = async (req, res) => {
    try {
        const connection = await Connection.findOneAndDelete({
            _id: req.params.id,
            status: "accepted",
            $or: [
                { sender: req.user._id },
                { receiver: req.user._id }
            ]
        });

        if (!connection) {
            return res.status(404).json({
                message: "Friend not found"
            });
        }

        res.status(200).json({
            message: "Unfriended successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Cancel Friend Request
const cancelRequest = async (req, res) => {
    try {
        const request = await Connection.findOneAndDelete({
            _id: req.params.id,
            sender: req.user._id,
            status: "pending"
        });

        if (!request) {
            return res.status(404).json({
                message: "Friend request not found"
            });
        }

        res.status(200).json({
            message: "Friend request cancelled"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Get Friends
const getFriends = async (req, res) => {
    try {
        const connections = await Connection.find({
            status: "accepted",
            $or: [
                { sender: req.user._id },
                { receiver: req.user._id }
            ]
        }).populate("sender receiver", "name email");

        res.status(200).json({ connections });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch friends",
            error: error.message
        });
    }
};

// Get Sent Friend Requests
const getSentRequests = async (req, res) => {
    try {
        const sentRequests = await Connection.find({
            sender: req.user._id,
            status: "pending"
        }).populate("receiver", "name email");

        res.status(200).json({
            sentRequests
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch sent requests"
        });
    }
};

module.exports = { sendRequest, getRequests, acceptRequest, rejectRequest , unfriend, cancelRequest, getFriends, getSentRequests };