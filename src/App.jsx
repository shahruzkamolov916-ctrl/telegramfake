
import React, { useState } from "react";
import "./index.css";

const initialChats = [
  { id: 1, name: "Saved Messages", avatar: "⭐", color: "#7189a6", message: "Your saved messages", time: "15:42", online: false, saved: true },
  { id: 2, name: "Alex Johnson", avatar: "A", color: "#e5a45e", message: "See you tomorrow!", time: "15:38", online: true },
  { id: 3, name: "Design Team 🎨", avatar: "D", color: "#9b78d1", message: "Maria: Nice work 🔥", time: "15:21", online: false, unread: 3 },
  { id: 4, name: "Frontend Developers", avatar: "F", color: "#51a9c8", message: "You: Check this code", time: "14:56", online: false, unread: 12 },
  { id: 5, name: "Sarah Williams", avatar: "S", color: "#d8758d", message: "❤️ Thank you!", time: "14:32", online: true },
  { id: 6, name: "Family ❤️", avatar: "❤️", color: "#d76d75", message: "Mom: Dinner is ready", time: "13:45", online: false, unread: 2 },
  { id: 7, name: "Tech News", avatar: "T", color: "#568fca", message: "New update available", time: "12:20", online: false },
  { id: 8, name: "David Miller", avatar: "D", color: "#7d9c75", message: "Let's go 🚀", time: "Yesterday", online: false },
  { id: 9, name: "University Group", avatar: "U", color: "#b58b63", message: "Meeting at 10:00", time: "Yesterday", online: false, unread: 5 },
  { id: 10, name: "Emma Wilson", avatar: "E", color: "#b37da5", message: "Good night!", time: "Yesterday", online: true },
];

const initialMessages = [
  { id: 1, text: "Hey! How are you doing?", time: "15:20", mine: false },
  { id: 2, text: "I'm good, thanks! What about you?", time: "15:22", mine: true },
  { id: 3, text: "Everything is great! 😊", time: "15:25", mine: false },
  { id: 4, text: "What are you working on?", time: "15:27", mine: false },
  { id: 5, text: "I'm building a new React project.", time: "15:30", mine: true },
  { id: 6, text: "Wow! That sounds interesting 🔥", time: "15:32", mine: false },
  { id: 7, text: "I'll show you when it's finished!", time: "15:35", mine: true },
  { id: 8, text: "See you tomorrow!", time: "15:38", mine: false },
];

function Icon({ name, size = 22 }) {
  const paths = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    edit: <><path d="m12 20 8-8-4-4-8 8-1 5z" /><path d="m14 6 4 4M4 20h5" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.1 10.4a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.2 2.5z" />,
    video: <><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
    attach: <path d="m21 11.5-8.5 8.5a5 5 0 0 1-7-7L14 4.5a3.5 3.5 0 0 1 5 5L10.5 18a2 2 0 0 1-3-3L16 6.5" />,
    smile: <><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    check: <><path d="m5 12 4 4L19 6" /><path d="m10 12 4 4 7-8" /></>,
    back: <path d="m15 18-6-6 6-6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    pin: <><path d="m16 3 5 5-4 1-5 5-1 5-3-3-3-3 5-1 5-5z" /></>,
    archive: <><rect x="3" y="4" width="18" height="5" rx="1" /><path d="M5 9v11h14V9M10 13h4" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function App() {
  const [chats, setChats] = useState(initialChats);
  const [activeChat, setActiveChat] = useState(initialChats[1]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [menuOpen, setMenuOpen] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    setMessages(prev => [
      ...prev,
      { id: Date.now(), text: message, time, mine: true }
    ]);

    setChats(prev => prev.map(chat =>
      chat.id === activeChat.id
        ? { ...chat, message: "You: " + message, time }
        : chat
    ));

    setMessage("");
    setEmojiOpen(false);
  }

  function openChat(chat) {
    setActiveChat(chat);
    setMessages(chat.id === 2 ? initialMessages : [
      { id: 1, text: chat.message, time: chat.time, mine: false }
    ]);
    setShowInfo(false);
  }

  return (
    <div className="telegram">
      <aside className="sidebar">
        <div className="sidebar-top">
          <button className="icon-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name="menu" />
          </button>
          <div className="search-box">
            <Icon name="search" size={19} />
            <input
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="search-shortcut">⌘ K</span>
          </div>
          <button className="icon-btn edit-btn">
            <Icon name="edit" />
          </button>
        </div>

        {menuOpen && (
          <div className="side-menu">
            <div className="menu-profile">
              <div className="avatar my-avatar">B</div>
              <div>
                <b>Bobur</b>
                <span>online</span>
              </div>
            </div>
            <div className="menu-item">👤 My Profile</div>
            <div className="menu-item">👥 New Group</div>
            <div className="menu-item">📞 Calls</div>
            <div className="menu-item">⚙️ Settings</div>
            <div className="menu-item">🌙 Night Mode</div>
          </div>
        )}

        <div className="chat-tabs">
          <button className="tab active-tab">All chats</button>
          <button className="tab">Personal</button>
          <button className="tab">Groups</button>
          <button className="tab">Channels</button>
        </div>

        <div className="chat-list">
          {filteredChats.map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${activeChat.id === chat.id ? "selected" : ""}`}
              onClick={() => openChat(chat)}
            >
              <div className="avatar" style={{ background: chat.color }}>
                {chat.avatar}
                {chat.online && <span className="online-dot" />}
              </div>

              <div className="chat-content">
                <div className="chat-line">
                  <h3>{chat.name}</h3>
                  <span className="chat-time">{chat.time}</span>
                </div>
                <div className="chat-line bottom-line">
                  <p>{chat.message}</p>
                  {chat.unread && (
                    <span className="unread">{chat.unread}</span>
                  )}
                  {chat.saved && <span className="saved-icon">📌</span>}
                </div>
              </div>
            </div>
          ))}

          {filteredChats.length === 0 && (
            <div className="empty-search">No chats found</div>
          )}
        </div>

        <button className="floating-edit" onClick={() => setSearch("")}>
          <Icon name="edit" size={24} />
        </button>
      </aside>

      <main className="chat-window">
        <header className="chat-header">
          <div className="header-user" onClick={() => setShowInfo(!showInfo)}>
            <div className="avatar header-avatar" style={{ background: activeChat.color }}>
              {activeChat.avatar}
            </div>
            <div className="header-user-info">
              <h3>{activeChat.name}</h3>
              <span>{activeChat.online ? "online" : "last seen recently"}</span>
            </div>
          </div>

          <div className="header-actions">
            <button className="icon-btn"><Icon name="search" /></button>
            <button className="icon-btn"><Icon name="phone" /></button>
            <button className="icon-btn"><Icon name="video" /></button>
            <button className="icon-btn" onClick={() => setShowInfo(!showInfo)}>
              <Icon name="more" />
            </button>
          </div>
        </header>

        <div className="messages-area">
          <div className="date-divider"><span>Today</span></div>

          <div className="message-list">
            {messages.map(msg => (
              <div key={msg.id} className={`message-row ${msg.mine ? "my-message-row" : ""}`}>
                <div className={`message ${msg.mine ? "my-message" : "other-message"}`}>
                  <p>{msg.text}</p>
                  <div className="message-meta">
                    <span>{msg.time}</span>
                    {msg.mine && <Icon name="check" size={16} />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="scroll-down">↓</div>
        </div>

        <div className="composer-wrapper">
          {emojiOpen && (
            <div className="emoji-panel">
              {["😀", "😂", "😍", "🥰", "🔥", "❤️", "👍", "🚀", "😊", "😭", "🎉", "💯"].map(emoji => (
                <button key={emoji} onClick={() => setMessage(prev => prev + emoji)}>
                  {emoji}
                </button>
              ))}
            </div>
          )}

          <form className="message-composer" onSubmit={sendMessage}>
            <button type="button" className="icon-btn attach-btn">
              <Icon name="attach" />
            </button>

            <input
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Message..."
            />

            <button type="button" className="icon-btn" onClick={() => setEmojiOpen(!emojiOpen)}>
              <Icon name="smile" />
            </button>

            {message.trim() ? (
              <button type="submit" className="send-btn">
                <Icon name="send" size={20} />
              </button>
            ) : (
              <button type="button" className="mic-btn">🎙</button>
            )}
          </form>
          <div className="composer-hint">Press Enter to send</div>
        </div>
      </main>

      {showInfo && (
        <aside className="info-panel">
          <div className="info-header">
            <b>Contact info</b>
            <button className="icon-btn" onClick={() => setShowInfo(false)}>
              <Icon name="close" />
            </button>
          </div>
          <div className="info-profile">
            <div className="avatar info-avatar" style={{ background: activeChat.color }}>
              {activeChat.avatar}
            </div>
            <h2>{activeChat.name}</h2>
            <span>{activeChat.online ? "online" : "last seen recently"}</span>
          </div>
          <div className="info-details">
            <div>📱 <span>+1 234 567 890</span></div>
            <div>🔔 <span>Notifications</span></div>
            <div>🖼️ <span>Shared Media</span></div>
            <div>🔒 <span>Privacy and Security</span></div>
          </div>
        </aside>
      )}
    </div>
  );
}

export default App;
