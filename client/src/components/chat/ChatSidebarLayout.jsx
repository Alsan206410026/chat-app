import React from 'react'
import { Outlet } from 'react-router-dom'
import ChatSidebar from './ChatSidebar.jsx'

function ChatSidebarLayout() {
    return (
        <div className="w-80">
            <ChatSidebar />
            <Outlet />
        </div>
    )
}

export default ChatSidebarLayout