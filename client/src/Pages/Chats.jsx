import { Outlet, useSearchParams } from "react-router-dom";
import ChatWindow from "../components/chat/ChatWindow.jsx";

function Chats() {
    const [searchParams] = useSearchParams();

    const userId = searchParams.get("userId");

    return (
        <div className="flex h-full">

            {/* Left Side */}
            <div className="w-1/2 border-r overflow-y-auto">
                <Outlet />
            </div>

            {/* Right Side */}
            <div className="w-1/2">
                {userId ? (
                    <ChatWindow userId={userId} />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        Select a friend to start chatting.
                    </div>
                )}
            </div>

        </div>
    );
}

export default Chats;