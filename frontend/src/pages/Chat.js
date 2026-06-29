import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

function Chat() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlReceiver = searchParams.get("receiver");

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [companions, setCompanions] = useState([]);
  const [activeReceiver, setActiveReceiver] = useState(urlReceiver || null);

  const user = JSON.parse(localStorage.getItem("user"));

  // 1. Fetch companions list (Shows up as a small navbar row at the top)
  useEffect(() => {
    if (!user?._id) return;

    const fetchCompanions = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/requests/companions/${user._id}`);
        setCompanions(res.data);
        
        // Fallback: If URL param is missing, auto-select the first buddy
        if (!urlReceiver && res.data.length > 0) {
          setActiveReceiver(res.data[0]._id);
          setSearchParams({ receiver: res.data[0]._id });
        }
      } catch (err) {
        console.error("Error loading travel buddies:", err);
      }
    };

    fetchCompanions();
  }, [user?._id, urlReceiver, setSearchParams]);

  // 2. Manage Socket.io connections
  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", user._id);

    if (activeReceiver) {
      loadMessages(activeReceiver);
    }

    socket.on("receive-message", (data) => {
      if (data.sender === activeReceiver || data.receiver === activeReceiver) {
        setMessages((prev) => [...prev, data]);
      }
    });

    return () => {
      socket.off("receive-message");
    };
  }, [activeReceiver]);

  const loadMessages = async (receiverId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/chat/${user._id}/${receiverId}`
      );
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectBuddy = (buddyId) => {
    setActiveReceiver(buddyId);
    setSearchParams({ receiver: buddyId });
  };

  const sendMessage = async () => {
    if (!message.trim() || !activeReceiver) return;

    const data = {
      sender: user._id,
      receiver: activeReceiver,
      message,
    };

    try {
      await axios.post("http://localhost:5000/api/chat/send", data);
      socket.emit("send-message", data);
      setMessages((prev) => [...prev, data]);
      setMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      {/* 1. Small top selection bar (Only shows if user has multiple active travel buddies) */}
      {companions.length > 0 && (
        <div style={{ marginBottom: "20px", padding: "10px", background: "#f8f9fa", borderRadius: "8px", border: "1px solid #eee" }}>
          <span style={{ marginRight: "10px", fontWeight: "bold", color: "#666" }}>Select Active Chat:</span>
          {companions.map((buddy) => (
            <button
              key={buddy._id}
              onClick={() => handleSelectBuddy(buddy._id)}
              style={{
                marginRight: "10px",
                padding: "6px 12px",
                borderRadius: "20px",
                border: activeReceiver === buddy._id ? "none" : "1px solid #ccc",
                backgroundColor: activeReceiver === buddy._id ? "#007bff" : "#fff",
                color: activeReceiver === buddy._id ? "#fff" : "#333",
                cursor: "pointer",
                fontWeight: "500",
                fontSize: "14px"
              }}
            >
              👤 {buddy.name}
            </button>
          ))}
        </div>
      )}

      <h2>💬 Travel Buddy Chat</h2>

      {/* Your original chat screen viewport starts here */}
      <div
        style={{
          border: "1px solid #ccc",
          height: "350px",
          overflowY: "auto",
          padding: "10px",
          marginBottom: "15px",
          background: "#fff"
        }}
      >
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <strong>
              {msg.sender === user._id ? "You" : "Travel Buddy"}:
            </strong>{" "}
            {msg.message}
          </div>
        ))}
      </div>

      <input
        type="text"
        value={message}
        placeholder="Type your message..."
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "80%", padding: "10px" }}
      />

      <button
        onClick={sendMessage}
        style={{ marginLeft: "10px", padding: "10px 20px" }}
      >
        Send
      </button>
    </div>
  );
}

export default Chat;

