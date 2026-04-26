import React, { useState } from "react";
import "../App.css";
import axios from "axios";

function Chat({ onAutoFill }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { type: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/agent?input_text=" + input
      );

      const aiData = res.data;

      const botMsg = { type: "bot", text: aiData.output };
      setMessages((prev) => [...prev, botMsg]);

      // 🔥 Autofill form
      onAutoFill({
        hcp_name: aiData.hcp_name,
        notes: aiData.notes,
        interaction_type: aiData.interaction_type,
        follow_up: aiData.follow_up,
      });

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Error connecting to backend" },
      ]);
    }

    setInput("");
    setLoading(false);
  };

  return (
    <div className="chat-container">
      <h3>AI Assistant</h3>

      <div className="chat-box">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={msg.type === "user" ? "chat-user" : "chat-bot"}
          >
            {msg.text}
          </div>
        ))}
        {loading && <div className="chat-bot">Typing...</div>}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe interaction..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;