import React, { useState, useRef, useEffect } from "react";

export default function ChatBox({ onAsk }) {
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  // Auto-focus input on load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    const userQuestion = input.trim();
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setChatHistory((prev) => [
      ...prev,
      { sender: "user", text: userQuestion, time: timestamp }
    ]);

    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const answer = onAsk(userQuestion);
      setChatHistory((prev) => [
        ...prev,
        { sender: "bot", text: answer, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
      ]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      {/* Chat Messages */}
      <div style={styles.history}>
        {chatHistory.map((msg, idx) => (
          <div
            key={idx}
            style={{
              ...styles.message,
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.sender === "user" ? "#DCF8C6" : "#fff",
              animation: "fadeIn 0.3s ease-in-out",
            }}
          >
            <div style={styles.messageText}>
              {msg.text}
            </div>
            <div style={styles.timestamp}>{msg.time}</div>
          </div>
        ))}

        {isLoading && (
          <div style={{ ...styles.message, backgroundColor: "#fff" }}>
            <TypingIndicator />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={styles.inputContainer}>
        <textarea
          ref={inputRef}
          placeholder="Type your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          style={styles.textarea}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          style={{
            ...styles.button,
            opacity: !input.trim() || isLoading ? 0.5 : 1,
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

// Typing indicator animation
function TypingIndicator() {
  return (
    <div style={styles.typingDots}>
      <span>.</span>
      <span>.</span>
      <span>.</span>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "350px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "10px",
    backgroundColor: "#f9f9f9",
    fontFamily: "sans-serif",
  },
  history: {
    flexGrow: 1,
    overflowY: "auto",
    marginBottom: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  message: {
    maxWidth: "75%",
    padding: "8px 12px",
    borderRadius: "15px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    position: "relative",
  },
  messageText: {
    fontSize: "14px",
    lineHeight: "1.4",
  },
  timestamp: {
    fontSize: "10px",
    color: "#666",
    marginTop: "4px",
    textAlign: "right",
  },
  inputContainer: {
    display: "flex",
    gap: "8px",
  },
  textarea: {
    flexGrow: 1,
    resize: "none",
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    padding: "8px 16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  typingDots: {
    display: "flex",
    gap: "3px",
    fontSize: "18px",
    animation: "blink 1.2s infinite",
  },
};
