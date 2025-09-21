import React, { useState } from 'react';

function SimpleApp() {
  const [currentPage, setCurrentPage] = useState('home');

  const goToChat = () => {
    alert('Going to chat!');
    setCurrentPage('chat');
  };

  const goToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'chat') {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h1>Chat Page</h1>
        <p>This is the chat page!</p>
        <button 
          onClick={goToHome}
          style={{
            background: 'blue',
            color: 'white',
            padding: '15px 30px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Simple Test App</h1>
      <p>This is a simple test to check if React is working</p>
      <button 
        onClick={goToChat}
        style={{
          background: 'green',
          color: 'white',
          padding: '15px 30px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Go to Chat
      </button>
    </div>
  );
}

export default SimpleApp;