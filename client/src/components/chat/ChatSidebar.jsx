import React from "react";
import { NavLink } from "react-router-dom";

function ChatSidebar() {
    return (
        <div className="w-full h-full min-h-0 bg-white p-4 overflow-y-auto">

            <h2 className="text-xl font-semibold mb-6">
                Chats
            </h2>

            <div className="flex items-center gap-6 border-b border-gray-200">

                <NavLink
                    to="."
                    end
                    className={({ isActive }) =>
                        `pb-3 font-medium ${
                            isActive
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-500 hover:text-blue-600"
                        }`
                    }
                >
                    Friends
                </NavLink>

                <NavLink
                    to="requests"
                    className={({ isActive }) =>
                        `pb-3 font-medium ${
                            isActive
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-500 hover:text-blue-600"
                        }`
                    }
                >
                    Requests
                </NavLink>

                <NavLink
                    to="users"
                    className={({ isActive }) =>
                        `pb-3 font-medium ${
                            isActive
                                ? "text-blue-600 border-b-2 border-blue-600"
                                : "text-gray-500 hover:text-blue-600"
                        }`
                    }
                >
                    All Users
                </NavLink>

            </div>

        </div>
    );
}

export default ChatSidebar;