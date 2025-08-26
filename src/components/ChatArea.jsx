import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';
import { generateContent } from '../utils/geminiApi';

const ChatArea = ({ currentConversation, onConversationUpdate }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load conversation messages when currentConversation changes
  useEffect(() => {
    if (currentConversation && currentConversation.messages) {
      setMessages(currentConversation.messages);
    } else {
      setMessages([]);
    }
  }, [currentConversation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    // Update conversation
    if (currentConversation && onConversationUpdate) {
      const updatedConversation = {
        ...currentConversation,
        messages: newMessages,
        title: currentConversation.messages.length === 0 ? inputValue.slice(0, 30) + '...' : currentConversation.title
      };
      onConversationUpdate(updatedConversation);
    }

    try {
      const aiResponse = await generateContent(inputValue);
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };
      const finalMessages = [...newMessages, aiMessage];
      setMessages(finalMessages);

      // Update conversation with AI response
      if (currentConversation && onConversationUpdate) {
        const updatedConversation = {
          ...currentConversation,
          messages: finalMessages
        };
        onConversationUpdate(updatedConversation);
      }
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Maaf, terjadi kesalahan. Silakan coba lagi.',
        sender: 'ai',
        timestamp: new Date(),
        isError: true
      };
      const finalMessages = [...newMessages, errorMessage];
      setMessages(finalMessages);

      if (currentConversation && onConversationUpdate) {
        const updatedConversation = {
          ...currentConversation,
          messages: finalMessages
        };
        onConversationUpdate(updatedConversation);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-area">
      <div className="chat-header">
        <div className="ai-status">
          <div className="status-indicator online"></div>
          <span>AI Assistant Online</span>
          {currentConversation && (
            <span className="conversation-title"> - {currentConversation.title}</span>
          )}
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 && (
          <div className="welcome-message">
            <Bot size={48} />
            <h2>Selamat datang di AI Assistant!</h2>
            <p>Saya siap membantu Anda. Silakan ajukan pertanyaan atau mulai percakapan.</p>
          </div>
        )}

        {messages.map(message => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-avatar">
              {message.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className="message-content">
              <div className={`message-bubble ${message.isError ? 'error' : ''}`}>
                {message.text}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message ai">
            <div className="message-avatar">
              <Bot size={20} />
            </div>
            <div className="message-content">
              <div className="message-bubble loading">
                <Loader className="loading-icon" size={16} />
                AI sedang mengetik...
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ketik pesan Anda..."
          disabled={isLoading}
        />
        <button type="submit" disabled={!inputValue.trim() || isLoading}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatArea;