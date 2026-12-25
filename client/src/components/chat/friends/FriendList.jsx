import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios.js";
import { AuthContext } from "../../../contex/AuthContext.jsx";

function FriendList() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [friends, setFriends] = useState([]);
    const [loading, setLoading] = useState(true);

    // Get all friends
    useEffect(() => {
        const getFriends = async () => {
            try {
                const response = await api.get("/connections/allfriends");

                setFriends(response.data.connections);
            } catch (error) {
                console.log("Error fetching friends:", error);
            } finally {
                setLoading(false);
            }
        };

        getFriends();
    }, []);

    // Unfriend user
    const handleUnfriend = async (connectionId) => {
        try {
            await api.delete(`/connections/unfriend/${connectionId}`);

            setFriends((previousFriends) =>
                previousFriends.filter(
                    (connectedFriend) =>
                        connectedFriend._id !== connectionId
                )
            );
        } catch (error) {
            console.log("Error unfriending user:", error);
        }
    };

    if (loading) {
        return <p className="p-4">Loading friends...</p>;
    }

    return (
        <div className="p-4">

            <h2 className="text-lg font-semibold mb-4">
                Friends
            </h2>

            <div className="space-y-3">

                {friends.map((connectedFriend) => {

                    const friend =
                        String(connectedFriend.sender._id) === String(user._id)
                            ? connectedFriend.receiver
                            : connectedFriend.sender;

                    return (
                        <div
                            key={connectedFriend._id}
                            className="flex items-center justify-between gap-3 border-b pb-3"
                        >

                            {/* Friend Name */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-medium truncate">
                                    {friend.name}
                                </h3>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2 shrink-0">

                                <button
                                    onClick={() =>
                                        navigate(`/dashboard/chats?userId=${friend._id}`)
                                    }
                                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg"
                                >
                                    Chat
                                </button>

                                <button
                                    onClick={() =>
                                        handleUnfriend(connectedFriend._id)
                                    }
                                    className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg"
                                >
                                    Unfriend
                                </button>

                            </div>
                        </div>
                    );
                })}

            </div>

            {friends.length === 0 && (
                <p className="text-sm text-gray-500">
                    No friends yet.
                </p>
            )}

        </div>
    );
}

export default FriendList;
