# Real-Time Chat Application

A full-stack real-time chat application built using the MERN Stack and Socket.IO. This application allows users to register, authenticate, manage friend requests, connect with other users, and exchange messages in real time.



## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Context API
- React Router DOM
- Axios
- Socket.IO Client
- React Hook Form

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Token (JWT)
- Cookie Parser
- Express Rate Limit

## Features

### 1. Authentication and Authorization
- User registration.
- User login and logout.
- JWT-based authentication.
- HTTP-only cookie-based authentication.
- Protected API routes.
- Protected frontend routes.
- Authentication middleware for verifying users.
- Socket.IO authentication using JWT cookies.

### 2. User Management
- Retrieve user information.
- View available users.
- Access authenticated user information.
- Manage user-related operations.

### 3. Friend Request and Connection Management
- Send friend requests to other users.
- View received friend requests.
- Accept friend requests.
- Reject friend requests.
- View sent friend requests.
- Cancel pending friend requests.
- View all accepted friends.
- Unfriend existing connections.
- Manage connection request statuses (Pending, Accepted, Rejected).

### 4. Real-Time Messaging
- Send and receive messages in real time.
- Real-time communication using Socket.IO.
- Conversation-based Socket.IO rooms.
- Authenticate users before establishing socket connections.
- Verify conversation participants before joining rooms.
- Save messages in MongoDB.
- Retrieve previous chat history.
- Display new messages without refreshing the page.
- Display total message count.

### 5. Frontend
- Component-based React architecture.
- Global authentication state management using React Context API.
- Client-side routing using React Router DOM.
- Protected dashboard routes.
- Chat interface with message input and message list.
- Separate message alignment for sender and receiver.
- Form handling using React Hook Form.

## Project Structure



Chat-app/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── contex/
│   │   ├── pages/
│   │   ├── socket/
│   │   └── App.jsx
│   │
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   │
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md




## Installation and Setup

Follow these steps to run the application locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd Chat-app
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd server
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory and configure the following environment variables:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://localhost:27017/ChatApp

JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the backend development server:

```bash
npm run dev
```

The backend server will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd client
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_BACKEND_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend application will run at:

`http://localhost:5173`

## Socket.IO Implementation

Socket.IO is used to enable real-time communication between authenticated users.

### How Real-Time Messaging Works

1. A user successfully logs into the application.
2. The frontend establishes a Socket.IO connection.
3. The backend authenticates the socket connection using the JWT stored in the HTTP-only cookie.
4. Authenticated users join their respective conversation rooms.
5. When a user sends a message, the backend identifies the conversation between the sender and receiver.
6. The message is saved in MongoDB.
7. After successfully saving the message, the backend emits a `newMessage` event to the corresponding conversation room.
8. Other connected users in that room receive the event and update their chat interface without refreshing the page.

## Authentication Flow

1. Users register using their name, email, and password.
2. Users log in with their registered credentials.
3. The backend verifies the credentials and generates a JWT.
4. The JWT is stored in an HTTP-only cookie.
5. Protected API routes verify the JWT before allowing access.
6. Socket.IO connections use the authentication cookie to verify connected users.
7. Users can log out to terminate their authenticated session.

## Database Models

MongoDB is used to store application data.

The main database models include:

- **User:** Stores user information and authentication-related data.
- **Connection:** Manages friend requests and connection statuses between users.
- **Conversation:** Stores conversation information and participant references.
- **Message:** Stores messages associated with conversations.

## Environment Variables

The application uses environment variables for configuration.

### server

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `CLIENT_URL` | Frontend application URL |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT authentication |
| `NODE_ENV` | Application environment |

### client

| Variable | Description |
|---|---|
| `VITE_BACKEND_URL` | Backend API base URL |
| `VITE_SOCKET_URL` | Socket.IO server URL |

Refer to the `.env.example` files for the required configuration.



## Future Improvements

- Responsive design for mobile, tablet, and desktop devices.
- Online/offline user status.
- Typing indicators.
- Message delivery status.
- Message read receipts.
- Improved chat experience.

## Author

**Alsan Pokharel**

MERN Stack Developer

- GitHub: [Alsan206410026](https://github.com/Alsan206410026)
- Portfolio: [alsanpokharel.com.np](https://alsanpokharel.com.np)

---
