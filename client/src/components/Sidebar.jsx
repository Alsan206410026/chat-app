
import { NavLink } from "react-router-dom";
import Logout from "./Logout";
import { AuthContext } from "../contex/AuthContext";
import { useContext } from "react";

function Sidebar() {

    const { user } = useContext(AuthContext);

    const linkStyle = ({ isActive }) =>
        `block px-4 py-3 rounded-lg transition ${isActive
            ? "bg-blue-600 text-white"
            : "text-gray-300 hover:bg-gray-800 hover:text-white"
        }`;

    return (
        <aside className="w-64 h-screen bg-gray-900 text-white p-5">

            <h2 className="text-xl font-bold mb-8">
                Chat App
            </h2>

            <nav className="flex flex-col gap-4">

                <NavLink to="/dashboard" end className={linkStyle}>
                    Dashboard
                </NavLink>

                <NavLink to="/dashboard/messages" className={linkStyle}>
                    Messages
                </NavLink>

                <NavLink to="/dashboard/chats" className={linkStyle}>
                    Chats
                </NavLink>

                <NavLink to="/dashboard/users" className={linkStyle}>
                    Users
                </NavLink>

                <div className="mt-4">
                    <Logout />
                    {user && (
                        <p className="mt-2 text-sm text-gray-400">
                            Logged in as: {user.name}
                        </p>
                    )}
                </div>

            </nav>

        </aside>
    );
}

export default Sidebar;
