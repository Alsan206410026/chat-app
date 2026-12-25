import { Outlet, useSearchParams } from "react-router-dom";
import ChatWindow from "../components/chat/ChatWindow.jsx";

function Chats() {

    const [searchParams] = useSearchParams();

    const userId = searchParams.get("userId");

    return (
        <div className="flex w-full h-full min-h-0 overflow-hidden">

            <div className="w-95 shrink-0 border-r overflow-y-auto">
                <Outlet />
            </div>

            <div className="flex-1 min-w-0">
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