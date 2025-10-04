import React, { useState } from 'react';
import './AdminChatbot.css';

const AdminChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { text: inputMessage, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:4000/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, role: 'admin' })
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      const botMessage = { text: data.reply, sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Admin Chatbot error:', error);
      const errorMessage = { 
        text: 'Connection error. Make sure the backend server is running on port 4000.', 
        sender: 'bot', 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, errorMessage]);
    }
    
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  const clearChat = () => setMessages([]);

  return (
    <div className="admin-chatbot-container">
      <div className={`admin-chatbot-toggle ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span>🤖</span>
      </div>

      {isOpen && (
        <div className="admin-chatbot-window">
          <div className="admin-chatbot-header">
            <div className="admin-chatbot-title">
              <span>🛠️ Admin Assistant</span>
            </div>
            <div className="admin-chatbot-controls">
              <button onClick={clearChat} className="clear-btn">🗑️</button>
              <button onClick={() => setIsOpen(false)} className="close-btn">✕</button>
            </div>
          </div>

          <div className="admin-chatbot-messages">
            {messages.length === 0 && (
              <div className="welcome-message">
                <p>Hello Admin! I can help with analytics, user management, and product operations.</p>
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <div className="message-content typing">Analyzing...</div>
              </div>
            )}
          </div>

          <div className="admin-chatbot-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about analytics, users, products..."
              disabled={isLoading}
            />
            <button onClick={sendMessage} disabled={isLoading || !inputMessage.trim()}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminChatbot;