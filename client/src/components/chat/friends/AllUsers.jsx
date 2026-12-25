
import { useState, useEffect } from "react";
import api from "../../../api/axios.js";

function AllUsers() {
    const [users, setUsers] = useState([]);
    const [connections, setConnections] = useState([]);
    const [requests, setRequests] = useState([]);
    const [sentRequests, setSentRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    // Specific user's request button state
    const [requested, setRequested] = useState({});

    // Fetch all required data
    useEffect(() => {
        const getAllData = async () => {
            try {
                const userResponse = await api.get("/users");
                setUsers(userResponse.data.users);

                const friendResponse = await api.get(
                    "/connections/allfriends"
                );
                setConnections(friendResponse.data.connections);

                const requestResponse = await api.get(
                    "/connections/requests"
                );
                setRequests(requestResponse.data.requests);

                const sentRequestResponse = await api.get(
                    "/connections/sentrequests"
                );
                setSentRequests(sentRequestResponse.data.sentRequests);

            } catch (error) {
                console.log("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        getAllData();
    }, []);

    // Add Friend
    const handleAddFriend = async (userId) => {
        try {
            const response = await api.post(
                `/connections/send/${userId}`
            );

            if (response.status === 201) {
                const newRequest = response.data.connection;

                setSentRequests((previousRequests) => [
                    ...previousRequests,
                    newRequest
                ]);

                setRequested((previous) => ({
                    ...previous,
                    [userId]: true
                }));
            }

        } catch (error) {
            console.log("Error sending friend request:", error);
        }
    };

    // Cancel Friend Request
    const handleCancelRequest = async (connectionId, userId) => {
        try {
            await api.delete(
                `/connections/cancel/${connectionId}`
            );

            setSentRequests((previousRequests) =>
                previousRequests.filter(
                    (sentRequest) => sentRequest._id !== connectionId
                )
            );

            setRequested((previous) => ({
                ...previous,
                [userId]: false
            }));

        } catch (error) {
            console.log("Error cancelling request:", error);
        }
    };

    // Accept Friend Request
    const handleAccept = async (connectionId) => {
        try {
            await api.put(
                `/connections/accept/${connectionId}`
            );

            setRequests((previousRequests) =>
                previousRequests.filter(
                    (request) => request._id !== connectionId
                )
            );

            const friendResponse = await api.get(
                "/connections/allfriends"
            );

            setConnections(friendResponse.data.connections);

        } catch (error) {
            console.log("Error accepting request:", error);
        }
    };

    // Reject Friend Request
    const handleReject = async (connectionId) => {
        try {
            await api.delete(
                `/connections/reject/${connectionId}`
            );

            setRequests((previousRequests) =>
                previousRequests.filter(
                    (request) => request._id !== connectionId
                )
            );

        } catch (error) {
            console.log("Error rejecting request:", error);
        }
    };

    // Unfriend
    const handleUnfriend = async (connectionId) => {
        try {
            await api.delete(
                `/connections/unfriend/${connectionId}`
            );

            setConnections((previousConnections) =>
                previousConnections.filter(
                    (connection) => connection._id !== connectionId
                )
            );

        } catch (error) {
            console.log("Error unfriending user:", error);
        }
    };

    if (loading) {
        return <p className="p-4">Loading users...</p>;
    }

    return (
        <div className="p-4">
            <h2 className="text-lg font-semibold mb-4">
                All Users
            </h2>

            {users.map((allUser) => {

                // Check accepted connection
                const acceptedConnection = connections.find(
                    (connection) =>
                        String(connection.sender._id) ===
                            String(allUser._id) ||
                        String(connection.receiver._id) ===
                            String(allUser._id)
                );

                // Check incoming request
                const incomingRequest = requests.find(
                    (friendRequest) =>
                        String(friendRequest.sender._id) ===
                        String(allUser._id)
                );

                // Check outgoing request
                const outgoingRequest = sentRequests.find(
                    (sentRequest) =>
                        String(
                            sentRequest.receiver?._id ||
                            sentRequest.receiver
                        ) === String(allUser._id)
                );

                return (
                    <div
                        key={allUser._id}
                        className="flex justify-between items-center border-b p-3"
                    >
                        <div>
                            <h3 className="font-medium">
                                {allUser.name}
                            </h3>
                        </div>

                        <div>
                            {acceptedConnection ? (

                                <button
                                    onClick={() =>
                                        handleUnfriend(
                                            acceptedConnection._id
                                        )
                                    }
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                                >
                                    Unfriend
                                </button>

                            ) : incomingRequest ? (

                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            handleAccept(
                                                incomingRequest._id
                                            )
                                        }
                                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded"
                                    >
                                        Accept
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleReject(
                                                incomingRequest._id
                                            )
                                        }
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                                    >
                                        Reject
                                    </button>
                                </div>

                            ) : requested[allUser._id] || outgoingRequest ? (

                                <button
                                    onClick={() =>
                                        handleCancelRequest(
                                            outgoingRequest._id,
                                            allUser._id
                                        )
                                    }
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded"
                                >
                                    Cancel Request
                                </button>

                            ) : (

                                <button
                                    onClick={() =>
                                        handleAddFriend(allUser._id)
                                    }
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded"
                                >
                                    Add Friend
                                </button>

                            )}
                        </div>
                    </div>
                );
            })}

            {users.length === 0 && (
                <p className="text-sm text-gray-500">
                    No users found.
                </p>
            )}
        </div>
    );
}

export default AllUsers;
