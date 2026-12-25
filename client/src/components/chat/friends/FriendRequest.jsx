
import { useState, useEffect } from "react";
import api from "../../../api/axios";

function FriendRequest() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    // Get received friend requests
    useEffect(() => {
        const getRequests = async () => {
            try {
                const response = await api.get("/connections/requests");

                setRequests(response.data.requests);
            } catch (error) {
                console.log("Error fetching requests:", error);
            } finally {
                setLoading(false);
            }
        };

        getRequests();
    }, []);

    // Accept friend request
    const handleAccept = async (connectionId) => {
        try {
            await api.put(`/connections/accept/${connectionId}`);

            const updatedRequests = requests.filter(
                (friendRequest) =>
                    friendRequest._id !== connectionId
            );

            setRequests(updatedRequests);
        } catch (error) {
            console.log("Error accepting request:", error);
        }
    };

    // Reject friend request
    const handleReject = async (connectionId) => {
        try {
            await api.delete(`/connections/reject/${connectionId}`);

            const updatedRequests = requests.filter(
                (friendRequest) =>
                    friendRequest._id !== connectionId
            );

            setRequests(updatedRequests);
        } catch (error) {
            console.log("Error rejecting request:", error);
        }
    };

    if (loading) {
        return <p>Loading friend requests...</p>;
    }

    return (
        <div className="p-4">

            <h2 className="text-lg font-semibold mb-4">
                Friend Requests
            </h2>

            {requests.map((friendRequest) => {

                const sender = friendRequest.sender;

                return (
                    <div
                        key={friendRequest._id}
                        className="flex justify-between items-center py-3"
                    >
                        <div>
                            <h3 className="font-medium">
                                {sender.name}
                            </h3>
                        </div>

                        <div className="flex gap-2">

                            <button
                                onClick={() =>
                                    handleAccept(friendRequest._id)
                                }
                                className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded"
                            >
                                Accept
                            </button>

                            <button
                                onClick={() =>
                                    handleReject(friendRequest._id)
                                }
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                            >
                                Reject
                            </button>

                        </div>
                    </div>
                );
            })}

            {requests.length === 0 && (
                <p className="text-sm text-gray-500">
                    No friend requests yet.
                </p>
            )}

        </div>
    );
}

export default FriendRequest;
