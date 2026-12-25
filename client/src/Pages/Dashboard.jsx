import Sidebar from "../components/Sidebar.jsx";
import { Outlet } from "react-router-dom";

function Dashboard() {

    return (
        <div className="flex w-full h-screen overflow-hidden">

            {/* Dashboard Sidebar */}
            <Sidebar />

            {/* Dashboard Content */}
            <main className="flex-1 min-w-0 min-h-0 overflow-hidden">
                <Outlet />
            </main>

        </div>
    );
}

export default Dashboard;