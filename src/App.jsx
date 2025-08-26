import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import VoiceNote from './components/VoiceNote';
import ImageGenerator from './components/ImageGenerator';
import './App.css';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [currentConversation, setCurrentConversation] = useState(null);
  const [conversations, setConversations] = useState([
    { 
      title: 'Getting Started', 
      timestamp: new Date(),
      messages: [
        {
          id: 1,
          text: 'Hello! How can I help you today?',
          sender: 'ai',
          timestamp: new Date()
        }
      ]
    },
    { 
      title: 'AI Capabilities', 
      timestamp: new Date(),
      messages: [
        {
          id: 1,
          text: 'What can you do?',
          sender: 'user',
          timestamp: new Date()
        },
        {
          id: 2,
          text: 'I can help you with various tasks including answering questions, writing content, analyzing text, helping with code, and much more. I can also help with voice notes and image generation through this interface.',
          sender: 'ai',
          timestamp: new Date()
        }
      ]
    }
  ]);

  const startNewConversation = () => {
    const newConv = {
      title: `New Chat ${conversations.length + 1}`,
      timestamp: new Date(),
      messages: []
    };
    setConversations(prev => [newConv, ...prev]);
    setCurrentConversation(newConv);
    setActiveTab('chat');
  };

  const handleConversationClick = (conversation, index) => {
    setCurrentConversation(conversation);
    setActiveTab('chat');
  };

  const updateCurrentConversation = (updatedConversation) => {
    setCurrentConversation(updatedConversation);
    setConversations(prev => 
      prev.map(conv => 
        conv === currentConversation ? updatedConversation : conv
      )
    );
  };

  const renderMainContent = () => {
    switch (activeTab) {
      case 'chat':
        return (
          <ChatArea 
            currentConversation={currentConversation}
            onConversationUpdate={updateCurrentConversation}
          />
        );
      case 'voice':
        return <VoiceNote />;
      case 'image':
        return <ImageGenerator />;
      case 'settings':
        return (
          <div className="settings">
            <h2>Settings</h2>
            <p>Configure your AI Assistant preferences here.</p>
          </div>
        );
      default:
        return (
          <ChatArea 
            currentConversation={currentConversation}
            onConversationUpdate={updateCurrentConversation}
          />
        );
    }
  };

  return (
    <div className="app">
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        conversations={conversations}
        startNewConversation={startNewConversation}
        onConversationClick={handleConversationClick}
      />
      <main className="main-content content-transition">
        {renderMainContent()}
      </main>
    </div>
  );
}

export default App;