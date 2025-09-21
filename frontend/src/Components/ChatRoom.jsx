import { useEffect, useState } from "react";
import io from "socket.io-client";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import styles from "./ChatRoom.module.css";

const socket = io("http://localhost:5000");

export default function ChatRoom({ username, room }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("joinRoom", room);

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, [room]);

  const sendMessage = (message) => {
    socket.emit("sendMessage", { room, user: username, message });
  };

  return (
    <div className={styles.chatRoom}>
      <h3>Room: {room}</h3>
      <MessageList messages={messages} />
      <MessageInput sendMessage={sendMessage} />
    </div>
  );
}
