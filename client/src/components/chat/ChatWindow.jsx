
import { useContext, useEffect, useRef, useState } from "react";
import api from "../../api/axios.js";
import { useForm } from "react-hook-form";
import { AuthContext } from "../../contex/AuthContext.jsx";
import socket from "../../socket/socket.js";

function ChatWindow({ userId }) {

    const [friend, setFriend] = useState(null);
    const [messages, setMessages] = useState([]);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);

    const { user } = useContext(AuthContext);
    const { register, handleSubmit, reset } = useForm();

    // Store Current Conversation ID
    const conversationIdRef = useRef(null);

    // Add Message Without Duplicates
    const addMessage = (newMessage) => {
        setMessages((prev) => {

            const alreadyExists = prev.some(
                (msg) => String(msg._id) === String(newMessage._id)
            );

            if (alreadyExists) {
                return prev;
            }

            return [...prev, newMessage];
        });
    };

    // Get Friend Details
    useEffect(() => {

        let cancelled = false;

        const getFriend = async () => {
            try {
                setFriend(null);

                const response = await api.get(`/users/${userId}`);

                if (!cancelled) {
                    setFriend(response.data.user);
                }

            } catch (error) {
                console.log("Error fetching friend:", error);
            }
        };

        if (userId) getFriend();

        return () => {
            cancelled = true;
        };

    }, [userId]);

    // Listen for New Messages
    useEffect(() => {

        const handleNewMessage = (newMessage) => {

            const messageConversationId = String(
                newMessage.conversation?._id ||
                newMessage.conversation
            );

            if (
                messageConversationId !==
                String(conversationIdRef.current)
            ) {
                return;
            }

            addMessage(newMessage);
        };

        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("newMessage", handleNewMessage);
        };

    }, [userId]);

    // Rejoin Conversation After Refresh / Reconnect
    useEffect(() => {

        const joinRoom = () => {

            const conversationId = conversationIdRef.current;

            if (conversationId) {
                socket.emit("joinConversation", conversationId);
            }
        };

        socket.on("connect", joinRoom);
        socket.connect();

        // Socket Already Connected
        if (socket.connected) {
            joinRoom();
        }

        return () => {
            socket.off("connect", joinRoom);
        };

    }, []);

    // Get Messages and Join Conversation
    useEffect(() => {

        let cancelled = false;
        let timer;

        conversationIdRef.current = null;

        setMessages([]);
        setLoadingMessages(true);

        const fetchMessages = async () => {
            try {

                const response = await api.get(`/messages/${userId}`);

                if (cancelled) return true;

                const { messages, conversationId } = response.data;

                setMessages(messages);

                if (conversationId) {

                    conversationIdRef.current =
                        String(conversationId);

                    socket.emit(
                        "joinConversation",
                        conversationId
                    );

                    return true;
                }

                return false;

            } catch (error) {
                console.log("Error fetching messages:", error);
                return false;
            }
        };

        const checkConversation = async () => {

            const conversationExists = await fetchMessages();

            if (cancelled) return;

            if (!conversationExists) {
                timer = setTimeout(
                    checkConversation,
                    1500
                );
            }
        };

        const start = async () => {

            await checkConversation();

            if (!cancelled) {
                setLoadingMessages(false);
            }
        };

        if (userId) {
            start();
        }

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };

    }, [userId]);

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

            const conversationId = response.data.conversationId;

            conversationIdRef.current =
                String(conversationId);

            socket.emit(
                "joinConversation",
                conversationId
            );

            addMessage(response.data.newMessage);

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
                    Total Messages: {messages.length}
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
