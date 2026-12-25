
import { useContext, useEffect, useState } from "react";
import api from "../../api/axios.js";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../contex/AuthContext.jsx";
import socket from "../../socket/socket.js";

function ChatWindow({ userId }) {

    const [friend, setFriend] = useState(null);
    const [messages, setMessages] = useState([]);
    const [totalMessages, setTotalMessages] = useState(0);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);

    const { user } = useContext(AuthContext);
    const { register, handleSubmit, reset } = useForm();


    // Add Message Without Duplicates
    const addMessage = (newMessage) => {

        setMessages((prev) => {

            const alreadyExists = prev.some(
                (msg) => msg._id === newMessage._id
            );

            if (alreadyExists) return prev;

            setTotalMessages((count) => count + 1);

            return [...prev, newMessage];
        });
    };


    // Get Friend Details
    useEffect(() => {

        const getFriend = async () => {
            try {
                setFriend(null);

                const response = await api.get(`/users/${userId}`);

                setFriend(response.data.user);

            } catch (error) {
                console.log("Error fetching friend:", error);
            }
        };

        if (userId) getFriend();

    }, [userId]);


    // Get Messages and Join Conversation
    useEffect(() => {

        const getMessages = async () => {

            try {
                setMessages([]);
                setTotalMessages(0);
                setLoadingMessages(true);

                const response = await api.get(`/messages/${userId}`);

                setMessages(response.data.messages);
                setTotalMessages(response.data.totalMessages);

                const conversationId = response.data.conversationId;

                if (conversationId) {
                    socket.emit("joinConversation", conversationId);
                }

            } catch (error) {
                console.log("Error fetching messages:", error);

            } finally {
                setLoadingMessages(false);
            }
        };

        if (userId) getMessages();

    }, [userId]);


    // Listen for New Messages
    useEffect(() => {

        const handleNewMessage = (newMessage) => {
            addMessage(newMessage);
        };

        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("newMessage", handleNewMessage);
        };

    }, []);


    // Send Message
    const onSubmit = async (data) => {

        const message = data.message?.trim();

        if (!message || !userId || sending) return;

        setSending(true);

        try {

            const response = await api.post("/messages/send", {
                receiver: userId,
                message
            });

            addMessage(response.data.newMessage);

            const conversationId = response.data.conversationId;

            if (conversationId) {
                socket.emit("joinConversation", conversationId);
            }

            reset();

        } catch (error) {

            console.log(
                "Error sending message:",
                error.response?.data || error.message
            );

        } finally {
            setSending(false);
        }
    };


    if (!friend) {
        return (
            <div className="h-full overflow-hidden p-4">
                Loading...
            </div>
        );
    }


    return (

        <div className="flex flex-col w-full h-full min-h-0 overflow-hidden">

            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between shrink-0">

                <h2 className="font-semibold">
                    {friend.name}
                </h2>

                <p className="text-sm text-gray-500">
                    Total Messages: {totalMessages}
                </p>

            </div>


            {/* Messages - Scrollable */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4">

                {loadingMessages ? (

                    <p className="text-center text-gray-500">
                        Loading messages...
                    </p>

                ) : messages.length === 0 ? (

                    <p className="text-center text-gray-500">
                        No messages yet. Start a conversation!
                    </p>

                ) : (

                    messages.map((msg) => (

                        <div
                            key={msg._id}
                            className={`flex mb-3 ${
                                String(msg.sender?._id || msg.sender) === String(user?._id)
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >

                            <p
                                className={`px-4 py-2 rounded-lg max-w-[70%] break-words ${
                                    String(msg.sender?._id || msg.sender) === String(user?._id)
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-200 text-black"
                                }`}
                            >
                                {msg.message}
                            </p>

                        </div>

                    ))

                )}

            </div>


            {/* Input - Fixed */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex gap-2 p-4 border-t shrink-0"
            >

                <input
                    type="text"
                    placeholder="Type a message..."
                    autoComplete="off"
                    {...register("message", { required: true })}
                    className="flex-1 min-w-0 border rounded-lg px-4 py-2 outline-none"
                />

                <button
                    type="submit"
                    disabled={sending}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg shrink-0 disabled:opacity-50"
                >
                    {sending ? "..." : "Send"}
                </button>

            </form>

        </div>
    );
}

export default ChatWindow;
