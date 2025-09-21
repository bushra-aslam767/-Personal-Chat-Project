import { io } from "socket.io-client";

// Apne backend ka URL likho
const socket = io("http://localhost:5000");

export default socket;
