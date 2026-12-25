
import React, { useEffect, useState, useContext } from "react";
import api from "../api/axios.js";
import { AuthContext } from "../contex/AuthContext.jsx";

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const { user } = useContext(AuthContext);

    useEffect(() => {

        const getAllUsers = async () => {
            try {
                const response = await api.get("/users");
                setUsers(response.data.users);

            } catch (error) {
                console.log("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        };

        getAllUsers();

    }, []);

    if (loading) {
        return <p className="p-3">Loading users...</p>;
    }

    return (
        <div className="p-3">

            {/* Total Users */}
            <div className="mb-4 border-b pb-3">
                <h2 className="text-sm text-gray-500">
                    Total Users
                </h2>

                <p className="text-2xl font-bold">
                    {users.length + 1}
                </p>
            </div>

            {/* All Users */}
            <div>
                <h2 className="font-semibold mb-3">
                    All Users
                </h2>

                {/* Current Logged-in User */}
                {user && (
                    <div className="p-2 border-b bg-gray-100 rounded mb-2">
                        <p className="font-medium">
                            {user.name} (You)
                        </p>

                        <p className="text-sm text-gray-500">
                            {user.email}
                        </p>
                    </div>
                )}

                {/* Other Users */}
                {users.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        No other users found.
                    </p>
                ) : (
                    users.map((user) => (
                        <div
                            key={user._id}
                            className="p-2 border-b"
                        >
                            <p className="font-medium">
                                {user.name}
                            </p>

                            <p className="text-sm text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
}

export default Users;
