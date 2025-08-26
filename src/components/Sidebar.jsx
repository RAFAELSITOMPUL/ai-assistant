import React from 'react';
import { MessageSquare, Mic, Image, Settings, Plus } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, conversations, startNewConversation }) => {
  const menuItems = [
    { id: 'chat', icon: MessageSquare, label: 'Chat' },
    { id: 'voice', icon: Mic, label: 'Voice Note' },
    { id: 'image', icon: Image, label: 'Generate Image' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">AI</div>
          <span>Assistant</span>
        </div>
        <button className="new-chat-btn" onClick={startNewConversation}>
          <Plus size={20} />
          New Chat
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="conversation-history">
        <h3>Recent Conversations</h3>
        <div className="conversation-list">
          {conversations.map((conv, index) => (
            <div key={index} className="conversation-item">
              <MessageSquare size={16} />
              <span>{conv.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;