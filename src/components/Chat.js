import React, { useState, useRef, useEffect } from 'react';

/**
 * Chat Component
 * Live chat for discussing sporting events
 */
const Chat = () => {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Admin', text: 'Welcome to the live chat! 👋', timestamp: '14:30' },
    { id: 2, user: 'Fan1', text: 'Excited for the football match today!', timestamp: '14:32' },
    { id: 3, user: 'Fan2', text: 'Go Blantyre City! ⚽', timestamp: '14:35' },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const sendMessage = () => {
    if (input.trim()) {
      const newMessage = {
        id: messages.length + 1,
        user: 'You',
        text: input,
        timestamp: getCurrentTime(),
      };
      setMessages([...messages, newMessage]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section className="chat-section">
      <h2>💬 Live Chat</h2>
      <p className="section-subtitle">Join the conversation</p>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`message ${msg.user === 'You' ? 'own-message' : 'other-message'}`}
            >
              <div className="message-header">
                <strong className="username">{msg.user}</strong>
                <span className="timestamp">{msg.timestamp}</span>
              </div>
              <div className="message-text">{msg.text}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
            rows="3"
            className="chat-textarea"
          />
          <button onClick={sendMessage} className="send-btn">
            📤 Send
          </button>
        </div>
      </div>
    </section>
  );
};

export default Chat;
