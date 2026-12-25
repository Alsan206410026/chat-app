import { Routes, Route } from "react-router-dom";

// Pages
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import Home from "./Pages/Home.jsx";
import Messages from "./Pages/Messages.jsx";
import Chats from "./Pages/Chats.jsx";
import Users from "./Pages/Users.jsx";

// Components
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ChatSidebarLayout from "./components/chat/ChatSidebarLayout.jsx";
import ChatWindow from "./components/chat/ChatWindow.jsx";
import FriendList from "./components/chat/friends/FriendList.jsx";
import FriendRequest from "./components/chat/friends/FriendRequest.jsx";
import AllUsers from "./components/chat/friends/AllUsers.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="messages" element={<Messages />} />
          <Route path="users" element={<Users />} />

          <Route path="chats" element={<Chats />}>
            <Route element={<ChatSidebarLayout />}>
              <Route index element={<FriendList />} />
              <Route path="requests" element={<FriendRequest />} />
              <Route path="users" element={<AllUsers />} />
            </Route>
          </Route>


        </Route>
      </Route>
    </Routes>
  );
}

export default App;