import { useState } from 'react';
import ChatBox from './ChatBox';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          className="floating-chat-button"
          onClick={() => setIsOpen(true)}
          title="Chat with Max"
        >
          <div className="chat-button-avatar">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              {/* Pixel art Max avatar */}
              <rect x="10" y="4" width="12" height="12" fill="#ffd93d"/>
              <rect x="12" y="6" width="8" height="6" fill="#6ec6ff"/>
              <rect x="12" y="6" width="2" height="2" fill="#fff"/>
              <rect x="11" y="16" width="10" height="8" fill="#ff6b9d"/>
              <rect x="7" y="16" width="4" height="6" fill="#ff6b9d"/>
              <rect x="21" y="16" width="4" height="6" fill="#ff6b9d"/>
              <rect x="5" y="14" width="3" height="3" fill="#ffd93d"/>
              <rect x="24" y="18" width="3" height="3" fill="#ffd93d"/>
              <rect x="11" y="24" width="4" height="4" fill="#1a4a6e"/>
              <rect x="17" y="24" width="4" height="4" fill="#1a4a6e"/>
              <rect x="13" y="14" width="6" height="10" fill="#7fdbda"/>
              <rect x="14" y="13" width="4" height="2" fill="#5ab5b4"/>
            </svg>
          </div>
          <span className="chat-button-text">Chat with Max</span>
          <div className="chat-pulse"></div>
        </button>
      )}

      {/* Chat Modal */}
      {isOpen && (
        <div className="floating-chat-modal">
          <div className="floating-chat-header">
            <div className="floating-chat-title">
              <span className="title-icon">💬</span>
              Chat with Max
            </div>
            <button
              className="floating-chat-close"
              onClick={() => setIsOpen(false)}
              title="Close chat"
            >
              ✕
            </button>
          </div>
          <div className="floating-chat-content">
            <ChatBox />
          </div>
        </div>
      )}
    </>
  );
}
