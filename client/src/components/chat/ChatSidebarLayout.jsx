import React from "react";
import { Outlet } from "react-router-dom";
import ChatSidebar from "./ChatSidebar.jsx";

function ChatSidebarLayout() {
    return (
        <div className="flex w-full h-full min-h-0 overflow-hidden">

            {/* Left Column: Chat Sidebar + Friends List */}
            <div className="w-90 h-full shrink-0 min-h-0 flex flex-col overflow-hidden">

                {/* Chat Navigation */}
                <div className="shrink-0">
                    <ChatSidebar />
                </div>

                {/* Friends List / Requests / All Users */}
                <div className="flex-1 min-h-0 overflow-y-auto">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default ChatSidebarLayout;