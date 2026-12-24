
import { Routes, Route } from "react-router-dom";

import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Dashboard from "./Pages/Dashboard.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./Pages/Home.jsx";
import Messages from "./Pages/Messages.jsx";
import Chats from "./Pages/Chats.jsx";
import Users from "./Pages/Users.jsx";

function App() {
  return (
    <Routes>
     
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

    
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="messages" element={<Messages />} />
          <Route path="chats" element={<Chats />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
