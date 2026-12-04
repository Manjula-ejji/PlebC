import { useEffect, useRef, useState } from 'react';
import { generateBotReply } from '../utils/plebcChatBot';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = 'plebc_chat_visitor';

export default function ChatWidget() {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');

  const [visitor, setVisitor] = useState(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lastTopic, setLastTopic] = useState(null);

  const [messages, setMessages] = useState(() => {
    const base = [
      {
        sender: 'bot',
        text: 'Hi! Welcome to PlebC Innovations. How can we help you with our tele-robotic ultrasound system?',
      },
      {
        sender: 'bot',
        text: 'Hey there, please leave your details so we can contact you even if you are no longer on the site.',
      },
    ];
    return base;
  });

  const rootRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (expanded && !open && rootRef.current && !rootRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [expanded, open]);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, visitor]);

  const isNameValid = formName.trim().length >= 2;
  const isEmailValid = EMAIL_RE.test(formEmail.trim());

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (submitting || visitor) return;

    const cleanName = formName.trim();
    const cleanEmail = formEmail.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/chat-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'enquiry',
          name: cleanName,
          email: cleanEmail,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        setFormError(
          data.error ||
            'Unable to send your details right now. Please try again or email plebcinnovations@gmail.com.'
        );
        return;
      }

      const savedVisitor = { name: cleanName, email: cleanEmail };
      setVisitor(savedVisitor);
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(savedVisitor));
      } catch {
        // ignore storage errors
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Thank you, ${cleanName}! Your details (${cleanEmail}) have been sent to our team. Feel free to ask any questions below.`,
        },
      ]);
    } catch {
      setFormError(
        'Network error while sending your details. Please try again or email plebcinnovations@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const { reply, topic, shouldNotify } = generateBotReply(trimmed, {
      visitor,
      lastTopic,
    });
    if (topic !== lastTopic) setLastTopic(topic);

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'bot', text: reply },
    ]);
    setInput('');

    if (visitor && shouldNotify) {
      try {
        await fetch('/api/chat-notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'message',
            name: visitor.name,
            email: visitor.email,
            message: trimmed,
          }),
        });
      } catch {
        // Follow-up notification best-effort without disrupting chat UX
      }
    }
  };

  const handleFabClick = () => {
    if (!expanded) {
      setExpanded(true);
      return;
    }
    setOpen((v) => !v);
  };

  const handleCollapse = (e) => {
    e.stopPropagation();
    setOpen(false);
    setExpanded(false);
  };

  return (
    <div className="chat-widget-root" ref={rootRef}>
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

            {!visitor && (
              <form className="chat-contact-card" onSubmit={handleFormSubmit} noValidate>
                <div className="chat-contact-field">
                  <label htmlFor="chat-visitor-name">Name</label>
                  <div className="chat-contact-input-wrap">
                    <input
                      id="chat-visitor-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => {
                        setFormName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="Your name"
                      disabled={submitting}
                    />
                    {isNameValid && (
                      <span className="chat-field-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </div>
                </div>

                <div className="chat-contact-field">
                  <label htmlFor="chat-visitor-email">Email</label>
                  <div className="chat-contact-input-wrap">
                    <input
                      id="chat-visitor-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => {
                        setFormEmail(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="you@example.com"
                      disabled={submitting}
                    />
                    {isEmailValid && (
                      <span className="chat-field-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </div>
                </div>

                {formError && (
                  <p className="chat-contact-error" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="chat-contact-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}

            <div ref={messagesEndRef} />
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

      <div className={`chat-fab-shell ${expanded ? 'is-expanded' : ''}`}>
        <button
          type="button"
          className={`chat-fab ${expanded ? 'is-expanded' : ''}`}
          aria-label={expanded ? "Let's Chat!" : 'Open chat button'}
          aria-expanded={expanded}
          onClick={handleFabClick}
        >
          <span className="chat-fab-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 10H6v-2h12v2zm0-3H6V7h12v2z" />
            </svg>
          </span>
          <span className="chat-fab-label">Let&apos;s Chat!</span>
        </button>

        {expanded && !open && (
          <button
            type="button"
            className="chat-fab-collapse"
            aria-label="Collapse chat button"
            onClick={handleCollapse}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
