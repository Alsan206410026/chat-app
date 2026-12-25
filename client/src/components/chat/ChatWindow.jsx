import { useEffect, useState } from "react";
import api from "../../api/axios.js";
import { useForm } from "react-hook-form";

function ChatWindow({ userId }) {
    console.log("ChatWindow User ID:", userId);
    const [friend, setFriend] = useState(null);

    const { register, handleSubmit, reset } = useForm();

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

        getFriend();
    }, [userId]);

    const onSubmit = (data) => {
        console.log(data.message);
        reset();
    };

    if (!friend) {
        return <p className="p-4">Loading...</p>;
    }

    return (
        <div className="flex flex-col h-full">

            <div className="p-4 border-b">
                <h2 className="font-semibold">{friend.name}</h2>
            </div>

            <div className="flex-1 p-4">
                <p>Chat with {friend.name}</p>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex gap-2 p-4 border-t"
            >
                <input
                    type="text"
                    placeholder="Type a message..."
                    {...register("message", { required: true })}
                    className="flex-1 border rounded-lg px-4 py-2"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Send
                </button>

            </form>

        </div>
    );
}

export default ChatWindow;