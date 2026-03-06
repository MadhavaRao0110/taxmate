import { useState } from "react";
import api from "../services/api";
import { FaRobot, FaPaperPlane } from "react-icons/fa";

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/chat", { message: input });

      setMessages([
        ...newMessages,
        { role: "assistant", content: response.data.reply },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Error getting response." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          className="btn btn-primary rounded-circle"
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "55px",
            height: "55px",
          }}
          onClick={() => setOpen(true)}
        >
          <FaRobot size={22} />
        </button>
      )}

      {open && (
        <div
          className="card shadow"
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "320px",
            height: "420px",
          }}
        >
          <div className="card-header d-flex justify-content-between">
            <strong>Tax Advisor</strong>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <div
            className="card-body"
            style={{ overflowY: "auto", height: "300px" }}
          >
            {messages.map((msg, idx) => (
              <div key={idx} className="mb-2">
                <strong>
                  {msg.role === "user" ? "You" : "Advisor"}:
                </strong>
                <div>{msg.content}</div>
              </div>
            ))}
            {loading && <div>Typing...</div>}
          </div>

          <div className="card-footer d-flex">
            <input
              className="form-control me-2"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask tax question..."
            />
            <button
              className="btn btn-primary"
              onClick={sendMessage}
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatWidget;