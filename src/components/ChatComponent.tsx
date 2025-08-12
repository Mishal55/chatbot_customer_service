// src/components/ChatComponent.tsx

import { useState } from "react";
import { sendMessageToOpenRouter, ChatMessage } from "@/api/chatbot";

function ChatComponent() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: ChatMessage = { role: "user", content: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await sendMessageToOpenRouter(updatedMessages);
      setMessages([...updatedMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "1rem" }}>
      <div style={{ marginBottom: "1rem" }}>
        {messages.map((msg, i) => (
          <p key={i}>
            <strong>{msg.role === "user" ? "You" : "Bot"}:</strong> {msg.content}
          </p>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
        placeholder="Type your message..."
        style={{ width: "100%", padding: "0.5rem" }}
      />
      <button onClick={handleSend} disabled={loading} style={{ marginTop: "0.5rem" }}>
        Send
      </button>
    </div>
  );
}

export default ChatComponent;
