import React, { useState } from 'react';
import './App.css';
import HomePage from './HomePage';
import SimpleChatPage from './SimpleChatPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateToChat = () => {
    console.log('=== NAVIGATE TO CHAT CALLED ===');
    console.log('Current page before:', currentPage);
    setCurrentPage('chat');
    console.log('Set page to: chat');
  };

  const navigateToHome = () => {
    console.log('Navigating to home page...');
    setCurrentPage('home');
  };

  console.log('Current page:', currentPage);

  return (
    <div className="main-container">
      {currentPage === 'home' && (
        <HomePage onNavigateToChat={navigateToChat} />
      )}
      {currentPage === 'chat' && (
        <SimpleChatPage onBackToHome={navigateToHome} />
      )}
    </div>
  );
}

export default App;