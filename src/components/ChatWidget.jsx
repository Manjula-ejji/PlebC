import { useState } from 'react';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi! Welcome to PlebC Innovations. How can we help you with our tele-robotic ultrasound system?',
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      {
        sender: 'bot',
        text: 'Thank you for reaching out! Our team will respond shortly. You can also email admin@plebc.com or call +91-9502448850.',
      },
    ]);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="chat-window" role="dialog" aria-label="PlebC Chat">
          <div className="chat-window-header">
            <div>
              <h4 className="chat-window-title">PlebC Innovations</h4>
              <p className="chat-window-status">We&apos;ll reply as soon as we can</p>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={handleSend}>
            <input
              type="text"
              className="chat-input"
              placeholder="Write your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send-btn">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chat-fab"
        aria-label="Let's Chat!"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 10H6v-2h12v2zm0-3H6V7h12v2z" />
        </svg>
        <span className="chat-fab-label">Let&apos;s Chat!</span>
      </button>
    </>
  );
}
