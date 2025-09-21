import styles from "./MessageList.module.css";

export default function MessageList({ messages }) {
  return (
    <div className={styles.messageList}>
      {messages.map((msg, idx) => (
        <div key={idx} className={styles.message}>
          <strong>{msg.user}: </strong> {msg.message}
        </div>
      ))}
    </div>
  );
}
